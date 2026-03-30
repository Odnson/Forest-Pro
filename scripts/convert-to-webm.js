/**
 * Video Converter: MP4 to WebM
 * 
 * Requires FFmpeg installed on your system.
 * Install FFmpeg: https://ffmpeg.org/download.html
 * 
 * Usage:
 *   node scripts/convert-to-webm.js
 * 
 * Or with custom input:
 *   node scripts/convert-to-webm.js path/to/video.mp4
 */

const { execSync, exec } = require('child_process');
const path = require('path');
const fs = require('fs');

// Configuration
const config = {
  // Quality: lower = better quality, larger file (recommended: 25-35)
  crf: 30,
  // Deadline: best, good, realtime (best = slowest but smallest)
  deadline: 'good',
  // CPU used: 0-8 (higher = faster encoding, larger file)
  cpuUsed: 4,
};

// Default videos to convert (in public folder)
const defaultVideos = [
  'Timeline 1.mp4',
  'Timeline 1 - REVERSE.mp4',
];

function checkFFmpeg() {
  try {
    execSync('ffmpeg -version', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function convertToWebM(inputPath) {
  return new Promise((resolve, reject) => {
    const outputPath = inputPath.replace(/\.mp4$/i, '.webm');
    const fileName = path.basename(inputPath);
    
    console.log(`\n🎬 Converting: ${fileName}`);
    console.log(`   Input:  ${inputPath}`);
    console.log(`   Output: ${outputPath}`);
    
    // Check if input exists
    if (!fs.existsSync(inputPath)) {
      reject(new Error(`File not found: ${inputPath}`));
      return;
    }
    
    const inputSize = fs.statSync(inputPath).size;
    console.log(`   Size:   ${formatBytes(inputSize)}`);
    console.log(`   Converting... (this may take a while)`);
    
    const startTime = Date.now();
    
    // FFmpeg command for WebM VP9 encoding
    const command = [
      'ffmpeg',
      '-y',                           // Overwrite output
      '-i', `"${inputPath}"`,         // Input file
      '-c:v', 'libvpx-vp9',           // VP9 codec
      '-crf', config.crf,             // Quality (lower = better)
      '-b:v', '0',                    // Variable bitrate
      '-deadline', config.deadline,   // Encoding speed
      '-cpu-used', config.cpuUsed,    // CPU usage
      '-an',                          // No audio (for background video)
      '-row-mt', '1',                 // Multi-threading
      `"${outputPath}"`               // Output file
    ].join(' ');
    
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(`FFmpeg error: ${error.message}`));
        return;
      }
      
      const duration = ((Date.now() - startTime) / 1000).toFixed(1);
      const outputSize = fs.statSync(outputPath).size;
      const savings = ((1 - outputSize / inputSize) * 100).toFixed(1);
      
      console.log(`   ✅ Done in ${duration}s`);
      console.log(`   📦 Output: ${formatBytes(outputSize)} (${savings}% smaller)`);
      
      resolve({
        input: inputPath,
        output: outputPath,
        inputSize,
        outputSize,
        savings: parseFloat(savings),
        duration: parseFloat(duration),
      });
    });
  });
}

async function main() {
  console.log('╔════════════════════════════════════════╗');
  console.log('║     MP4 to WebM Video Converter        ║');
  console.log('╚════════════════════════════════════════╝');
  
  // Check FFmpeg
  if (!checkFFmpeg()) {
    console.error('\n❌ FFmpeg not found!');
    console.error('   Please install FFmpeg: https://ffmpeg.org/download.html');
    console.error('   Windows: winget install FFmpeg');
    console.error('   Mac: brew install ffmpeg');
    process.exit(1);
  }
  
  console.log('\n✅ FFmpeg found');
  
  // Get videos to convert
  let videos = process.argv.slice(2);
  
  if (videos.length === 0) {
    // Use default videos in public folder
    const publicDir = path.join(__dirname, '..', 'public');
    videos = defaultVideos.map(v => path.join(publicDir, v));
    console.log(`\n📁 Converting default videos in: ${publicDir}`);
  }
  
  const results = [];
  
  for (const video of videos) {
    try {
      const result = await convertToWebM(video);
      results.push(result);
    } catch (error) {
      console.error(`\n❌ Error: ${error.message}`);
    }
  }
  
  // Summary
  if (results.length > 0) {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║              Summary                   ║');
    console.log('╚════════════════════════════════════════╝');
    
    const totalInputSize = results.reduce((sum, r) => sum + r.inputSize, 0);
    const totalOutputSize = results.reduce((sum, r) => sum + r.outputSize, 0);
    const totalSavings = ((1 - totalOutputSize / totalInputSize) * 100).toFixed(1);
    
    console.log(`\n   Files converted: ${results.length}`);
    console.log(`   Total input:     ${formatBytes(totalInputSize)}`);
    console.log(`   Total output:    ${formatBytes(totalOutputSize)}`);
    console.log(`   Total savings:   ${totalSavings}%`);
    
    console.log('\n📝 Next steps:');
    console.log('   1. Update hero-video-scene.tsx to use WebM with MP4 fallback');
    console.log('   2. Test in browser');
  }
}

main().catch(console.error);
