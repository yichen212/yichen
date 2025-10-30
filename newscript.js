const el = (id) => document.getElementById(id);

// DOM元素获取
const file = el("file"),
  videoFile = el("videoFile"),
  colsR = el("cols"),
  rowsR = el("rows");

const tileSel = el("tile"),
  fg = el("fg"),
  bg = el("bg"),
  fgHex = el("fgHex"),
  bgHex = el("bgHex");
const lockAR = el("lockAR");

// 滤镜效果相关元素
const brightness = el("brightness"),
  contrast = el("contrast"),
  brightnessVal = el("brightnessVal"),
  contrastVal = el("contrastVal");
const exportBtn = el("exportBtn"),
  exportVideoBtn = el("exportVideoBtn");

// 动画预设相关元素
const animationPreset = el("animationPreset");
const animationButtons = el("animationButtons");
const playAnimationBtn = el("playAnimationBtn");
const stopAnimationBtn = el("stopAnimationBtn");

// 画布缩放相关元素
const zoomSlider = el("zoomSlider");
const zoomVal = el("zoomVal");
const zoomFitBtn = el("zoomFitBtn");
const zoomControlPanel = el("zoomControlPanel");

// 移除视频控制按钮相关元素
const cv = el("cv"),
  ctx = cv.getContext("2d");

// 禁用抗锯齿以获得清晰的像素格
ctx.imageSmoothingEnabled = false;
ctx.webkitImageSmoothingEnabled = false;
ctx.mozImageSmoothingEnabled = false;
ctx.msImageSmoothingEnabled = false;
const video = el("video");


// Riso印刷效果相关元素
const useRiso = el("useRiso");
const risoLayer2 = el("risoLayer2");
const risoLayer3 = el("risoLayer3");
const risoLayer2Hex = el("risoLayer2Hex");
const risoLayer3Hex = el("risoLayer3Hex");

// 渐变色控制元素
const risoLayer2Gradient = el("risoLayer2Gradient");
const risoLayer3Gradient = el("risoLayer3Gradient");
const risoLayer2GradientControls = el("risoLayer2GradientControls");
const risoLayer3GradientControls = el("risoLayer3GradientControls");
const risoLayer2SolidControls = el("risoLayer2SolidControls");
const risoLayer3SolidControls = el("risoLayer3SolidControls");
const risoLayer2Start = el("risoLayer2Start");
const risoLayer2End = el("risoLayer2End");
const risoLayer2StartHex = el("risoLayer2StartHex");
const risoLayer2EndHex = el("risoLayer2EndHex");
const risoLayer2CenterX = el("risoLayer2CenterX");
const risoLayer2CenterY = el("risoLayer2CenterY");
const risoLayer2CenterXVal = el("risoLayer2CenterXVal");
const risoLayer2CenterYVal = el("risoLayer2CenterYVal");
const risoLayer3Start = el("risoLayer3Start");
const risoLayer3End = el("risoLayer3End");
const risoLayer3StartHex = el("risoLayer3StartHex");
const risoLayer3EndHex = el("risoLayer3EndHex");
const risoLayer3CenterX = el("risoLayer3CenterX");
const risoLayer3CenterY = el("risoLayer3CenterY");
const risoLayer3CenterXVal = el("risoLayer3CenterXVal");
const risoLayer3CenterYVal = el("risoLayer3CenterYVal");

const risoControls = el("risoControls");
const risoControls2 = el("risoControls2");

// 第二层控制元素
const layer2X = el("layer2X");
const layer2Y = el("layer2Y");
const layer2Scale = el("layer2Scale");
const layer2Opacity = el("layer2Opacity");
const layer2XVal = el("layer2XVal");
const layer2YVal = el("layer2YVal");
const layer2ScaleVal = el("layer2ScaleVal");
const layer2OpacityVal = el("layer2OpacityVal");

// 第三层控制元素
const layer3X = el("layer3X");
const layer3Y = el("layer3Y");
const layer3Scale = el("layer3Scale");
const layer3Opacity = el("layer3Opacity");
const layer3XVal = el("layer3XVal");
const layer3YVal = el("layer3YVal");
const layer3ScaleVal = el("layer3ScaleVal");
const layer3OpacityVal = el("layer3OpacityVal");

// 全局状态
let imgBitmap = null;
let isVideoMode = false;
let isPlaying = false;
let animationId = null;
// 存储图片的原始宽高比
let imageAspectRatio = null;

// 画布缩放状态
let currentZoom = 100; // 当前缩放比例 (50-200%)
let originalCanvasWidth = 800; // 原始画布宽度
let originalCanvasHeight = 600; // 原始画布高度

// 当前展开的卡片
let currentExpandedCard = null;

// 动画状态
let isAnimationPlaying = false;
let animationStartTime = 0;


/**
 * 计算像素亮度值
 * @param {number} r - 红色值
 * @param {number} g - 绿色值  
 * @param {number} b - 蓝色值
 * @returns {number} 亮度值 (0-1)
 */
function luma(r, g, b) {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/**
 * 绘制SVG像素格
 * @param {string} kind - 图案类型
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} w - 宽度
 * @param {number} h - 高度
 * @param {number} weight - 权重 (0-1)
 * @param {string} color - 颜色
 * @param {boolean} useGradient - 是否使用渐变
 * @param {string} startColor - 渐变起始色
 * @param {string} endColor - 渐变结束色
 */

/**
 * 绘制像素点阵形状
 * @param {string} kind - 形状类型
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} w - 宽度
 * @param {number} h - 高度
 * @param {number} weight - 权重 (0-1)
 * @param {string} color - 颜色
 * @param {boolean} useGradient - 是否使用渐变
 * @param {string} startColor - 渐变起始色
 * @param {string} endColor - 渐变结束色
 */
function drawTile(kind, x, y, w, h, weight, color, useGradient = false, startColor = null, endColor = null, centerX = 0.5, centerY = 0.5) {
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  if (useGradient && startColor && endColor) {
    // 计算渐变中心位置（相对于画布）
    const canvasCenterX = cv.width * centerX;
    const canvasCenterY = cv.height * centerY;
    const radius = Math.max(cv.width, cv.height) * 0.8; // 渐变半径
    const gradient = createRadialGradient(canvasCenterX, canvasCenterY, radius, startColor, endColor);
    ctx.fillStyle = gradient;
    ctx.strokeStyle = gradient;
        } else {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  }

  if (kind === "rect") {
    const ww = w * weight;
    const hh = h * weight;
    const ox = x + (w - ww) / 2;
    const oy = y + (h - hh) / 2;
    ctx.fillRect(ox, oy, ww, hh);
  }

  if (kind === "circle") {
    const r = 0.5 * Math.min(w, h) * weight;
    const cx = x + w / 2,
      cy = y + h / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (kind === "triangle") {
    const scale = weight;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y + (1 - scale) * h);
    ctx.lineTo(x + (1 - scale) * w / 2, y + h - (1 - scale) * h / 2);
    ctx.lineTo(x + w - (1 - scale) * w / 2, y + h - (1 - scale) * h / 2);
    ctx.closePath();
    ctx.fill();
  }

  if (kind === "line") {
    const lines = Math.max(1, Math.round(6 * weight));
    const margin = w * 0.15;
    const gap = (w - margin * 2) / (lines - 1 || 1);
    ctx.lineWidth = Math.max(1, Math.round(2 * weight));
    for (let i = 0; i < lines; i++) {
      const lx = x + margin + i * gap;
      ctx.beginPath();
      ctx.moveTo(lx, y + 4);
      ctx.lineTo(lx, y + h - 4);
      ctx.stroke();
    }
  }
}

/**
 * 创建径向渐变色
 * @param {number} centerX - 渐变中心X坐标
 * @param {number} centerY - 渐变中心Y坐标
 * @param {number} radius - 渐变半径
 * @param {string} startColor - 起始颜色
 * @param {string} endColor - 结束颜色
 * @returns {CanvasGradient} 渐变色对象
 */
function createRadialGradient(centerX, centerY, radius, startColor, endColor) {
  const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
  gradient.addColorStop(0, startColor);
  gradient.addColorStop(1, endColor);
  return gradient;
}

/**
 * 绘制Riso印刷效果（两层偏移叠加）
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} w - 宽度
 * @param {number} h - 高度
 * @param {number} weight - 权重 (0-1)
 * @param {string} patternType - 图案类型
 * @param {string} layer2Color - 第二层颜色
 * @param {string} layer3Color - 第三层颜色
 */
function drawRisoPattern(x, y, w, h, weight, patternType, layer2Color, layer3Color, animationScale = null) {
  // 保存当前状态
  ctx.save();
  
  // 如果有动画缩放值就使用它，否则使用默认100%
  const scaleFactor = animationScale !== null ? animationScale : 1.0;
  
  // 获取各层的控制参数
  const layer2XOffset = parseInt(layer2X.value) || 1;
  const layer2YOffset = parseInt(layer2Y.value) || 1;
  
  // 获取用户设置的层级缩放值
  const userLayer2Scale = (parseInt(layer2Scale.value) || 100) / 100;
  const userLayer3Scale = (parseInt(layer3Scale.value) || 100) / 100;
  
  // 根据是否有动画缩放值来决定使用哪种缩放
  let layer2ScaleValue, layer3ScaleValue;
  if (animationScale !== null) {
    // 动画模式：在用户设置的基础上应用动画缩放
    // 第一层：用户设置的缩放 * (0.5 -> 1.0)
    layer2ScaleValue = userLayer2Scale * scaleFactor; 
    // 第二层反向：用户设置的缩放 * (1.5 -> 1.0)
    layer3ScaleValue = userLayer3Scale * (2 - scaleFactor);
  } else {
    // 非动画模式：使用用户设置的层级缩放值
    layer2ScaleValue = userLayer2Scale;
    layer3ScaleValue = userLayer3Scale;
  }
  
  const layer2OpacityValue = (parseInt(layer2Opacity.value) || 100) / 100;
  
  const layer3XOffset = parseInt(layer3X.value) || 2;
  const layer3YOffset = parseInt(layer3Y.value) || 2;
  const layer3OpacityValue = (parseInt(layer3Opacity.value) || 100) / 100;
  
  // 检查是否启用渐变
  const layer2GradientEnabled = document.querySelector('input[name="layer2ColorMode"]:checked').value === 'gradient';
  const layer3GradientEnabled = document.querySelector('input[name="layer3ColorMode"]:checked').value === 'gradient';
  
  // 第一层：基础层（使用layer2Color，正常weight逻辑，应用layer2控制参数）
  ctx.globalAlpha = layer2OpacityValue;
  
  if (layer2GradientEnabled) {
    // 使用渐变
    const layer2StartColor = risoLayer2Start.value;
    const layer2EndColor = risoLayer2End.value;
    const layer2CenterX = (parseInt(risoLayer2CenterX.value) || 50) / 100;
    const layer2CenterY = (parseInt(risoLayer2CenterY.value) || 50) / 100;
    
    // 计算渐变中心位置（相对于整个画布）
    const canvasCenterX = cv.width * layer2CenterX;
    const canvasCenterY = cv.height * layer2CenterY;
    const radius = Math.max(cv.width, cv.height) * 0.8;
    const gradient = createRadialGradient(canvasCenterX, canvasCenterY, radius, layer2StartColor, layer2EndColor);
    
    drawTile(patternType, x + layer2XOffset, y + layer2YOffset, w * layer2ScaleValue, h * layer2ScaleValue, weight, gradient);
  } else {
    // 使用单一颜色
    drawTile(patternType, x + layer2XOffset, y + layer2YOffset, w * layer2ScaleValue, h * layer2ScaleValue, weight, layer2Color);
  }
  
  // 第二层：偏移层（使用layer3Color，反向weight逻辑，正片叠底效果）
  ctx.globalAlpha = layer3OpacityValue;
  // 设置正片叠底混合模式
  ctx.globalCompositeOperation = 'multiply';
  // 反向weight：图片颜色越深，像素格越小
  const reversedWeight = 1 - weight;
  
  if (layer3GradientEnabled) {
    // 使用渐变
    const layer3StartColor = risoLayer3Start.value;
    const layer3EndColor = risoLayer3End.value;
    const layer3CenterX = (parseInt(risoLayer3CenterX.value) || 50) / 100;
    const layer3CenterY = (parseInt(risoLayer3CenterY.value) || 50) / 100;
    
    // 计算渐变中心位置（相对于整个画布）
    const canvasCenterX = cv.width * layer3CenterX;
    const canvasCenterY = cv.height * layer3CenterY;
    const radius = Math.max(cv.width, cv.height) * 0.8;
    const gradient = createRadialGradient(canvasCenterX, canvasCenterY, radius, layer3StartColor, layer3EndColor);
    
    drawTile(patternType, x + layer3XOffset, y + layer3YOffset, w * layer3ScaleValue, h * layer3ScaleValue, reversedWeight, gradient);
  } else {
    // 使用单一颜色
    drawTile(patternType, x + layer3XOffset, y + layer3YOffset, w * layer3ScaleValue, h * layer3ScaleValue, reversedWeight, layer3Color);
  }
  
  // 恢复混合模式
  ctx.globalCompositeOperation = 'source-over';
  
  // 恢复状态
  ctx.restore();
}


/**
 * 渐变动画效果
 * 网格参数从小变大，持续3秒左右
 */
function gradientAnimation() {
  if (!isAnimationPlaying) {
    console.log('渐变动画已停止');
    return;
  }
  
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  const currentTime = Date.now();
  const elapsed = currentTime - animationStartTime;
  
  // 动画总时长：6秒（两遍变化 + 中间停顿）
  const totalDuration = 6000;
  
  if (elapsed >= totalDuration) {
    // 动画结束，保持在最终状态
    console.log('渐变动画结束，保持在最终状态');
    stopAnimation();
    return;
  }
  
  // 清空画布
  ctx.clearRect(0, 0, cv.width, cv.height);
  
  if (!imgBitmap) return;
  
  // 获取原始网格参数
  const originalCols = parseInt(colsR.value);
  const originalRows = parseInt(rowsR.value);
  
  // 计算图片宽高比
  const imgAspectRatio = imgBitmap.width / imgBitmap.height;
  
  // 计算最小密度和最大密度（保持正方形像素）
  const minDensity = Math.max(1, Math.min(originalCols, originalRows) * 0.3); // 从30%开始，减少重复感
  const maxDensity = Math.min(originalCols, originalRows); // 到100%
  
  // 计算当前密度（两遍变化：正常→高密度→停顿→高密度→正常）
  const progress = elapsed / totalDuration;
  
  let currentDensity;
  if (progress <= 0.33) {
    // 第一遍：从正常密度到高密度（0-2秒）
    const firstPassProgress = progress / 0.33;
    const easedProgress = easeInOutQuart(firstPassProgress);
    currentDensity = minDensity + (maxDensity - minDensity) * easedProgress;
  } else if (progress <= 0.5) {
    // 停顿：保持高密度（2-3秒）
    currentDensity = maxDensity;
  } else {
    // 第二遍：从高密度回到正常密度（3-6秒）
    const secondPassProgress = (progress - 0.5) / 0.5;
    const easedProgress = easeInOutQuart(secondPassProgress);
    currentDensity = maxDensity - (maxDensity - minDensity) * easedProgress;
  }
  
  // 确定当前阶段
  let currentPhase;
  if (progress <= 0.33) {
    currentPhase = '第一遍：正常→高密度';
  } else if (progress <= 0.5) {
    currentPhase = '停顿：保持高密度';
  } else {
    currentPhase = '第二遍：高密度→正常';
  }
  
  console.log('渐变动画进度:', {
    elapsed,
    progress: progress.toFixed(3),
    currentPhase,
    minDensity,
    maxDensity,
    currentDensity: currentDensity.toFixed(1)
  });
  
  // 根据图片宽高比计算当前网格数
  let currentCols, currentRows;
  if (imgAspectRatio >= 1) {
    // 宽度 >= 高度，以高度为基准
    currentRows = Math.max(1, Math.round(currentDensity));
    currentCols = Math.max(1, Math.round(currentDensity * imgAspectRatio));
  } else {
    // 高度 > 宽度，以宽度为基准
    currentCols = Math.max(1, Math.round(currentDensity));
    currentRows = Math.max(1, Math.round(currentDensity / imgAspectRatio));
  }
  
  console.log('当前网格参数:', {
    originalCols,
    originalRows,
    imgAspectRatio: imgAspectRatio.toFixed(2),
    currentCols,
    currentRows,
    cellW: (cv.width / currentCols).toFixed(1),
    cellH: (cv.height / currentRows).toFixed(1)
  });
  
  const cellW = cv.width / currentCols;
  const cellH = cv.height / currentRows;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;
  
  // 创建临时canvas获取图片数据
  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d");
  tempCanvas.width = currentCols;
  tempCanvas.height = currentRows;
  tempCtx.drawImage(imgBitmap, 0, 0, currentCols, currentRows);
  const imgData = tempCtx.getImageData(0, 0, currentCols, currentRows);
  
  // 绘制背景
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cv.width, cv.height);
  
  // 绘制像素格（无闪烁效果）
  let drawnPixels = 0;
  for (let y = 0; y < currentRows; y++) {
    for (let x = 0; x < currentCols; x++) {
      const cx = x * cellW;
      const cy = y * cellH;
      
      const dataIndex = (y * currentCols + x) * 4;
      const r = imgData.data[dataIndex];
      const g = imgData.data[dataIndex + 1];
      const b = imgData.data[dataIndex + 2];
      const weight = luma(r, g, b);
      
      // 渐变动画不使用闪烁效果，直接使用原始权重
      const clampedWeight = weight;
      
      if (useRisoEffect) {
        drawRisoPattern(cx, cy, cellW, cellH, clampedWeight, useTile, risoLayer2Color, risoLayer3Color);
      } else {
        drawTile(useTile, cx, cy, cellW, cellH, clampedWeight, fgColor);
      }
      drawnPixels++;
    }
  }
  
  console.log(`绘制了 ${drawnPixels} 个像素格 (${currentCols} x ${currentRows})`);
  
  // 继续动画（只运行一遍，4秒后自动停止）
  animationId = requestAnimationFrame(gradientAnimation);
}

/**
 * 放射动画效果
 * 每个单元格根据到中心的距离和方向进行形变拉伸，从正方形变成矩形
 */
function radialAnimation() {
  if (!isAnimationPlaying) {
    console.log('放射动画已停止');
    return;
  }
  
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  const currentTime = Date.now();
  const elapsed = currentTime - animationStartTime;
  
  // 动画总时长：1秒
  const totalDuration = 1000;
  
  // 动画持续循环，不自动停止
  // 如果需要停止，用户需要手动点击停止按钮
  
  // 清空画布
  ctx.clearRect(0, 0, cv.width, cv.height);
  
  const cols = parseInt(colsR.value);
  const rows = parseInt(rowsR.value);
  const cellW = cv.width / cols;
  const cellH = cv.height / rows;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;
  
  // 创建临时canvas获取图片数据（如果有图片的话）
  let imgData = null;
  if (imgBitmap) {
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = cols;
    tempCanvas.height = rows;
    tempCtx.drawImage(imgBitmap, 0, 0, cols, rows);
    imgData = tempCtx.getImageData(0, 0, cols, rows);
  }
  
  // 绘制背景
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cv.width, cv.height);
  
  // 计算动画进度 (0-1)，实现放大回缩循环效果
  const progress = elapsed / totalDuration;
  // 使用正弦函数实现放大回缩循环：0 -> 1 -> 0
  const cycleProgress = Math.sin(progress * Math.PI);
  
  // 计算中心点
  const centerX = cols / 2;
  const centerY = rows / 2;
  
  // 计算最大距离（从中心到角落的距离）
  const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
  
  console.log('放射动画进度:', {
    elapsed,
    progress: progress.toFixed(3),
    cycleProgress: cycleProgress.toFixed(3),
    centerX: centerX.toFixed(1),
    centerY: centerY.toFixed(1),
    maxDistance: maxDistance.toFixed(1)
  });
  
  // 绘制像素格
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // 计算当前像素格到中心的距离
      const distanceFromCenter = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      
      // 计算拉伸强度：距离中心越远，拉伸强度越大
      const stretchIntensity = (distanceFromCenter / maxDistance) * cycleProgress;
      
      // 计算从中心到当前像素格的角度（弧度）
      const deltaX = x - centerX;
      const deltaY = y - centerY;
      const angle = Math.atan2(deltaY, deltaX); // 角度范围：-π 到 π
      
      // 获取像素数据（如果有图片的话）
      let weight = 0.5; // 默认权重
      if (imgBitmap) {
        const dataIndex = (y * cols + x) * 4;
        const r = imgData.data[dataIndex];
        const g = imgData.data[dataIndex + 1];
        const b = imgData.data[dataIndex + 2];
        weight = luma(r, g, b);
      }
      
      // 方块位置保持不变
      const cellX = x * cellW;
      const cellY = y * cellH;
      
      // 计算投影拉伸效果
      // 投影长度：距离中心越远，投影越长
      const projectionLength = stretchIntensity * cellW * 2; // 最大投影长度为2个单元格宽度
      
      // 计算投影的终点位置
      const projectionEndX = cellX + cellW/2 + Math.cos(angle) * projectionLength;
      const projectionEndY = cellY + cellH/2 + Math.sin(angle) * projectionLength;
      
      // 保存当前画布状态
      ctx.save();
      
      // 绘制原始方块（位置不变）
      if (useRisoEffect) {
        drawRisoPattern(cellX, cellY, cellW, cellH, weight, useTile, risoLayer2Color, risoLayer3Color);
      } else {
        drawTile(useTile, cellX, cellY, cellW, cellH, weight, fgColor);
      }
      
      // 绘制投影效果
      if (projectionLength > 1) { // 只有当投影足够长时才绘制
        // 计算投影的位置
        const projectionX = cellX + Math.cos(angle) * projectionLength;
        const projectionY = cellY + Math.sin(angle) * projectionLength;
        
        // 设置投影样式
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = fgColor;
        
        // 绘制投影连接线（从原始方块到投影方块）
        // 连接线的粗细根据方块的形状和权重计算
        const connectionWidth = Math.max(1, cellW * weight); // 连接线宽度根据权重变化
        
        // 计算连接线的起点和终点
        const startX = cellX + cellW/2;
        const startY = cellY + cellH/2;
        const endX = projectionX + cellW/2;
        const endY = projectionY + cellH/2;
        
        // 设置连接线颜色（Riso效果使用对应颜色）
        const connectionColor = useRisoEffect ? risoLayer2Color : fgColor;
        
        // 绘制方形连接线
        ctx.fillStyle = connectionColor;
        
        // 计算连接线的角度和长度
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const lineLength = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const lineAngle = Math.atan2(deltaY, deltaX);
        
        // 绘制方形连接线
        ctx.save();
        ctx.translate(startX, startY);
        ctx.rotate(lineAngle);
        ctx.fillRect(0, -connectionWidth/2, lineLength, connectionWidth);
        ctx.restore();
        
        // 绘制投影方块（使用与原始方块相同的形状和大小）
        if (useRisoEffect) {
          // Riso效果：只有第一层有投影，第二层保持不动
          // 只绘制第一层（基础层）的投影
          drawTile(useTile, projectionX, projectionY, cellW, cellH, weight, risoLayer2Color);
        } else {
          // 使用单一图案投影
          drawTile(useTile, projectionX, projectionY, cellW, cellH, weight, fgColor);
        }
      }
      
      // 恢复画布状态
      ctx.restore();
    }
  }
  
  console.log('放射动画帧完成，继续下一帧');
  // 继续动画
  animationId = requestAnimationFrame(radialAnimation);
}

/**
 * 互换动画效果
 * 颜色越重的地方，方块越大（与正常情况相反）
 */
function swapAnimation() {
  if (!isAnimationPlaying) {
    console.log('互换动画已停止');
    return;
  }
  
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  const currentTime = Date.now();
  const elapsed = currentTime - animationStartTime;
  
  // 动画总时长：8秒（两遍变化）
  const totalDuration = 8000;
  
  if (elapsed >= totalDuration) {
    // 动画结束，保持在最终状态
    console.log('互换动画结束，保持在最终状态');
    stopAnimation();
    return;
  }
  
  // 清空画布
  ctx.clearRect(0, 0, cv.width, cv.height);
  
  // 获取网格参数（与正常渲染保持一致）
  let cols, rows;
  if (imgBitmap) {
    const COLS = parseInt(colsR.value, 10);
    const ROWS = parseInt(rowsR.value, 10);
    
    // 计算实际使用的网格参数（考虑宽高比锁定）
    let sampleW = COLS, sampleH = ROWS;
    if (lockAR.checked) {
      const ar = imgBitmap.width / imgBitmap.height;
      sampleW = COLS;
      sampleH = Math.round(COLS / ar);
      if (sampleH > ROWS) {
        sampleH = ROWS;
        sampleW = Math.round(ROWS * ar);
      }
    }
    cols = sampleW;
    rows = sampleH;
  } else {
    cols = parseInt(colsR.value);
    rows = parseInt(rowsR.value);
  }
  
  const cellW = cv.width / cols;
  const cellH = cv.height / rows;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;
  
  // 创建临时canvas获取图片数据（如果有图片的话）
  let imgData = null;
  if (imgBitmap) {
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = cols;
    tempCanvas.height = rows;
    tempCtx.drawImage(imgBitmap, 0, 0, cols, rows);
    imgData = tempCtx.getImageData(0, 0, cols, rows);
  }
  
  // 绘制背景
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cv.width, cv.height);
  
  // 动画进度已弃用，现在每个像素独立决定状态
  // 绘制像素格
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // 获取像素数据（如果有图片的话）
      let weight = 0.5; // 默认权重
      if (imgBitmap) {
        const dataIndex = (y * cols + x) * 4;
        const r = imgData.data[dataIndex];
        const g = imgData.data[dataIndex + 1];
        const b = imgData.data[dataIndex + 2];
        weight = luma(r, g, b);
      }
      
      // 方块位置保持不变
      const cellX = x * cellW;
      const cellY = y * cellH;
      
      // 根据行距离计算渐变更换
      const rowDistanceFromLeftBottom = rows - 1 - y;
      const rowDistanceRatio = (rows - 1) > 0 ? rowDistanceFromLeftBottom / (rows - 1) : 0;
      
      // 计算动画进度
      const progress = elapsed / totalDuration;
      
      let swapProgress;
      if (progress <= 0.4) {
        // 第一遍：从左下到右上扩散
        const firstPassProgress = progress / 0.4;
        const delayFactor = rowDistanceRatio * 0.25;
        const adjustedProgress = Math.max(0, Math.min(1, (firstPassProgress - delayFactor) / (1 - delayFactor)));
        swapProgress = adjustedProgress;
      } else if (progress <= 0.6) {
        // 停顿：保持完全互换状态
        swapProgress = 1;
      } else {
        // 第二遍：从右上到左下恢复
        const secondPassProgress = (progress - 0.6) / 0.4;
        const reversedRatio = 1 - rowDistanceRatio;
        const delayFactor = reversedRatio * 0.25;
        const adjustedProgress = Math.max(0, Math.min(1, (secondPassProgress - delayFactor) / (1 - delayFactor)));
        swapProgress = 1 - adjustedProgress;
      }
      
      // 计算最终权重（从原样到反向）
      const finalWeight = weight + (1 - weight - weight) * swapProgress;
      
      // 绘制方块（位置固定，大小根据权重变化）
      if (useRisoEffect) {
        // Riso效果：绘制两层不同颜色的像素格
        drawRisoPattern(cellX, cellY, cellW, cellH, finalWeight, useTile, risoLayer2Color, risoLayer3Color);
      } else {
        // 使用单一图案
        drawTile(useTile, cellX, cellY, cellW, cellH, finalWeight, fgColor);
      }
    }
  }
  
  console.log('互换动画帧完成，继续下一帧');
  // 继续动画
  animationId = requestAnimationFrame(swapAnimation);
}

/**
 * 打字机动画效果
 * 两层像素格分别从上至下和从下至上逐字打印
 */
function typewriterAnimation() {
  if (!isAnimationPlaying) {
    console.log('打字机动画已停止');
    return;
  }
  
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  const currentTime = Date.now();
  const elapsed = currentTime - animationStartTime;
  
  // 每个像素格的显示间隔（毫秒）
  const pixelDelay = 1.25;
  
  // 清空画布
  ctx.clearRect(0, 0, cv.width, cv.height);
  
  if (!imgBitmap) return;
  
  const cols = parseInt(colsR.value);
  const rows = parseInt(rowsR.value);
  const cellW = cv.width / cols;
  const cellH = cv.height / rows;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;
  
  // 创建临时canvas获取图片数据
  const tempCanvas = document.createElement('canvas');
  const tempCtx = tempCanvas.getContext('2d');
  tempCanvas.width = cols;
  tempCanvas.height = rows;
  tempCtx.drawImage(imgBitmap, 0, 0, cols, rows);
  const imgData = tempCtx.getImageData(0, 0, cols, rows);
  
  // 绘制背景
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cv.width, cv.height);
  
  // 计算当前应该显示的像素格数量
  const totalPixels = cols * rows;
  const currentPixelIndex = Math.floor(elapsed / pixelDelay);
  
  if (currentPixelIndex >= totalPixels) {
    // 动画结束
    stopAnimation();
    return;
  }
  
  // 绘制像素格
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const dataIndex = (y * cols + x) * 4;
      const r = imgData.data[dataIndex];
      const g = imgData.data[dataIndex + 1];
      const b = imgData.data[dataIndex + 2];
      const weight = luma(r, g, b);
      
      // 第一层：从左到右，每列从上到下打印
      const leftToRightPixelIndex = y * cols + x;
      const shouldDrawLayer2 = leftToRightPixelIndex <= currentPixelIndex;
      
      // 第二层：从右到左，每列从下到上打印
      const rightToLeftPixelIndex = (rows - 1 - y) * cols + (cols - 1 - x);
      const shouldDrawLayer3 = rightToLeftPixelIndex <= currentPixelIndex;
      
      if (shouldDrawLayer2 || shouldDrawLayer3) {
        if (useRisoEffect) {
          // Riso效果：绘制两层不同颜色的像素格
          // 先绘制第二层：从右到左，每列从下到上打印（默认偏移：右5px，下10px）
          if (shouldDrawLayer3) {
            const cx = x * cellW + 5;
            const cy = y * cellH + 10;
            const reversedWeight = 1 - weight; // 第二层使用反向权重
            drawTile(useTile, cx, cy, cellW, cellH, reversedWeight, risoLayer3Color);
          }
          
          // 再绘制第一层：从左到右，每列从上到下打印（默认偏移：左5px，上10px）
          if (shouldDrawLayer2) {
            const cx = x * cellW - 5;
            const cy = y * cellH - 10;
            drawTile(useTile, cx, cy, cellW, cellH, weight, risoLayer2Color);
          }
        } else {
          // 普通效果：绘制单层像素格
          // 先绘制第二层：从右到左，每列从下到上打印（默认偏移：右5px，下10px）
          if (shouldDrawLayer3) {
            const cx = x * cellW + 5;
            const cy = y * cellH + 10;
            drawTile(useTile, cx, cy, cellW, cellH, weight, fgColor);
          }
          
          // 再绘制第一层：从左到右，每列从上到下打印（默认偏移：左5px，上10px）
          if (shouldDrawLayer2) {
            const cx = x * cellW - 5;
            const cy = y * cellH - 10;
            drawTile(useTile, cx, cy, cellW, cellH, weight, fgColor);
          }
        }
      }
    }
  }
  
  // 继续动画
  animationId = requestAnimationFrame(typewriterAnimation);
}

/**
 * 绘制Riso印刷效果（支持动画模式的两个独立缩放值）
 * @param {number} x - X坐标
 * @param {number} y - Y坐标
 * @param {number} w - 宽度
 * @param {number} h - 高度
 * @param {number} weight - 权重
 * @param {string} patternType - 图案类型
 * @param {string} layer2Color - 第二层颜色
 * @param {string} layer3Color - 第三层颜色
 * @param {number} layer2AnimScale - 第一层动画缩放值
 * @param {number} layer3AnimScale - 第二层动画缩放值
 */
function drawRisoPatternDoubleScale(x, y, w, h, weight, patternType, layer2Color, layer3Color, layer2AnimScale, layer3AnimScale) {
  // 保存当前状态
  ctx.save();
  
  // 获取用户设置的层级缩放值
  const userLayer2Scale = (parseInt(layer2Scale.value) || 100) / 100;
  const userLayer3Scale = (parseInt(layer3Scale.value) || 100) / 100;
  
  // 获取各层的控制参数
  const layer2XOffset = parseInt(layer2X.value) || 1;
  const layer2YOffset = parseInt(layer2Y.value) || 1;
  const layer2ScaleValue = userLayer2Scale * layer2AnimScale;
  const layer2OpacityValue = (parseInt(layer2Opacity.value) || 100) / 100;
  
  const layer3XOffset = parseInt(layer3X.value) || 2;
  const layer3YOffset = parseInt(layer3Y.value) || 2;
  const layer3ScaleValue = userLayer3Scale * layer3AnimScale;
  const layer3OpacityValue = (parseInt(layer3Opacity.value) || 100) / 100;
  
  // 检查是否启用渐变
  const layer2GradientEnabled = document.querySelector('input[name="layer2ColorMode"]:checked').value === 'gradient';
  const layer3GradientEnabled = document.querySelector('input[name="layer3ColorMode"]:checked').value === 'gradient';
  
  // 第一层：基础层
  ctx.globalAlpha = layer2OpacityValue;
  
  if (layer2GradientEnabled) {
    const layer2StartColor = risoLayer2Start.value;
    const layer2EndColor = risoLayer2End.value;
    const layer2CenterX = (parseInt(risoLayer2CenterX.value) || 50) / 100;
    const layer2CenterY = (parseInt(risoLayer2CenterY.value) || 50) / 100;
    const canvasCenterX = cv.width * layer2CenterX;
    const canvasCenterY = cv.height * layer2CenterY;
    const radius = Math.max(cv.width, cv.height) * 0.8;
    const gradient = createRadialGradient(canvasCenterX, canvasCenterY, radius, layer2StartColor, layer2EndColor);
    drawTile(patternType, x + layer2XOffset, y + layer2YOffset, w * layer2ScaleValue, h * layer2ScaleValue, weight, gradient);
  } else {
    drawTile(patternType, x + layer2XOffset, y + layer2YOffset, w * layer2ScaleValue, h * layer2ScaleValue, weight, layer2Color);
  }
  
  // 第二层：偏移层
  ctx.globalAlpha = layer3OpacityValue;
  ctx.globalCompositeOperation = 'multiply';
  const reversedWeight = 1 - weight;
  
  if (layer3GradientEnabled) {
    const layer3StartColor = risoLayer3Start.value;
    const layer3EndColor = risoLayer3End.value;
    const layer3CenterX = (parseInt(risoLayer3CenterX.value) || 50) / 100;
    const layer3CenterY = (parseInt(risoLayer3CenterY.value) || 50) / 100;
    const canvasCenterX = cv.width * layer3CenterX;
    const canvasCenterY = cv.height * layer3CenterY;
    const radius = Math.max(cv.width, cv.height) * 0.8;
    const gradient = createRadialGradient(canvasCenterX, canvasCenterY, radius, layer3StartColor, layer3EndColor);
    drawTile(patternType, x + layer3XOffset, y + layer3YOffset, w * layer3ScaleValue, h * layer3ScaleValue, reversedWeight, gradient);
  } else {
    drawTile(patternType, x + layer3XOffset, y + layer3YOffset, w * layer3ScaleValue, h * layer3ScaleValue, reversedWeight, layer3Color);
  }
  
  ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
}

/**
 * 缓动函数：三次贝塞尔缓动
 */
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * 缓动函数：四次贝塞尔缓动（更平滑）
 */
function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/**
 * 缓动函数：三次贝塞尔缓动 - 先慢后快（ease-in）
 * @param {number} t - 进度值 (0-1)
 * @returns {number} 缓动后的值
 */
function easeInCubic(t) {
  return t * t * t;
}

/**
 * 缓动函数：三次贝塞尔缓动 - 先快后慢（ease-out）
 * @param {number} t - 进度值 (0-1)
 * @returns {number} 缓动后的值
 */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * 缓动函数：五次贝塞尔缓动 - 先慢后快（ease-in，更陡峭）
 * @param {number} t - 进度值 (0-1)
 * @returns {number} 缓动后的值
 */
function easeInQuint(t) {
  return t * t * t * t * t;
}

/**
 * 缓动函数：五次贝塞尔缓动 - 先快后慢（ease-out，更陡峭）
 * @param {number} t - 进度值 (0-1)
 * @returns {number} 缓动后的值
 */
function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

/**
 * 应用画布缩放
 * @param {number} zoomPercent - 缩放百分比 (50-200)
 */
function applyCanvasZoom(zoomPercent) {
  currentZoom = zoomPercent;
  
  // 计算新的画布尺寸
  const newWidth = Math.round(originalCanvasWidth * (zoomPercent / 100));
  const newHeight = Math.round(originalCanvasHeight * (zoomPercent / 100));
  
  // 设置画布尺寸
  cv.width = newWidth;
  cv.height = newHeight;
  
  // 更新缩放值显示
  zoomVal.textContent = zoomPercent;
  zoomSlider.value = zoomPercent;
  
  // 重新渲染内容
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
}

/**
 * 适应窗口大小
 */
function fitToWindow() {
  const container = document.querySelector('.media-container');
  const containerRect = container.getBoundingClientRect();
  const padding = 40; // 容器内边距
  
  const availableWidth = containerRect.width - padding;
  const availableHeight = containerRect.height - padding;
  
  // 计算适应窗口的缩放比例
  const scaleX = availableWidth / originalCanvasWidth;
  const scaleY = availableHeight / originalCanvasHeight;
  const scale = Math.min(scaleX, scaleY, 2); // 最大200%
  
  const zoomPercent = Math.max(50, Math.min(200, Math.round(scale * 100)));
  applyCanvasZoom(zoomPercent);
}




/**
 * 开始动画
 */
function startAnimation() {
  console.log('开始动画，当前预设:', animationPreset.value);
  if (isAnimationPlaying) {
    console.log('动画已在播放中');
    return;
  }
  
  isAnimationPlaying = true;
  animationStartTime = Date.now();
  playAnimationBtn.textContent = "播放中...";
  
  if (animationPreset.value === 'typewriter') {
    console.log('启动打字机动画');
    typewriterAnimation();
  } else if (animationPreset.value === 'gradient') {
    console.log('启动渐变动画');
    gradientAnimation();
  } else if (animationPreset.value === 'radial') {
    console.log('启动放射动画');
    radialAnimation();
  } else if (animationPreset.value === 'swap') {
    console.log('启动互换动画');
    swapAnimation();
  } else {
    console.log('未知的动画预设:', animationPreset.value);
  }
}

/**
 * 停止动画
 */
function stopAnimation() {
  isAnimationPlaying = false;
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  playAnimationBtn.textContent = "播放动画";
  // 恢复正常渲染
  render();
}

/**
 * 图片上传处理
 */
file.onchange = async () => {
  const fileObj = file.files[0];
  if (!fileObj) return;
  
  // 重置视频模式
  resetVideoMode();
  
  const img = new Image();
  img.src = URL.createObjectURL(fileObj);
  await img.decode();
  
  // 计算并存储图片的宽高比
  imageAspectRatio = img.width / img.height;
  
  // 根据图片尺寸设置画布尺寸
  originalCanvasWidth = img.width;
  originalCanvasHeight = img.height;
  
  // 应用当前缩放
  cv.width = Math.round(originalCanvasWidth * (currentZoom / 100));
  cv.height = Math.round(originalCanvasHeight * (currentZoom / 100));
  
  imgBitmap = await createImageBitmap(img);
  isVideoMode = false;
  render();
};

/**
 * 视频上传处理
 */
videoFile.onchange = async () => {
  const fileObj = videoFile.files[0];
  if (!fileObj) return;
  
  // 重置图片模式
  imgBitmap = null;
  isVideoMode = true;
  
  const videoUrl = URL.createObjectURL(fileObj);
  video.src = videoUrl;
  video.loop = true; // 设置循环播放
  video.muted = true; // 静音播放
  video.autoplay = true; // 自动播放
  video.load();
  
  // 显示导出视频按钮
  exportVideoBtn.style.display = "block";
  
  // 视频加载完成后开始播放和渲染
  video.addEventListener('loadeddata', () => {
    // 根据视频实际尺寸设置画布尺寸
    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;
    
    if (videoWidth && videoHeight) {
      // 设置原始画布尺寸为视频尺寸
      originalCanvasWidth = videoWidth;
      originalCanvasHeight = videoHeight;
      
      // 应用当前缩放
      cv.width = Math.round(originalCanvasWidth * (currentZoom / 100));
      cv.height = Math.round(originalCanvasHeight * (currentZoom / 100));
    }
    
    video.play(); // 开始播放
    renderVideoFrame();
    // 开始渲染循环
    renderVideoLoop();
  });
};


/**
 * 视频渲染循环
 */
function renderVideoLoop() {
  if (!isVideoMode) return;
  
  renderVideoFrame();
  animationId = requestAnimationFrame(renderVideoLoop);
}

/**
 * 渲染视频当前帧
 */
function renderVideoFrame() {
  if (!isVideoMode || !video.src) return;
  
  // 创建临时canvas来获取视频帧
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = video.videoWidth || video.width;
  tempCanvas.height = video.videoHeight || video.height;
  const tempCtx = tempCanvas.getContext("2d");
  
  // 将视频帧绘制到临时canvas
  tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);
  
  // 获取像素数据
  const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
  const { data } = imageData;
  
  // 渲染像素点阵 - 使用实时参数
  renderFromImageDataRealtime(data, tempCanvas.width, tempCanvas.height);
}

/**
 * 应用滤镜效果到ImageData
 * @param {ImageData} imageData - 原始图像数据
 * @param {number} brightness - 亮度值 (-100 到 100)
 * @param {number} contrast - 对比度值 (0 到 200)
 * @returns {ImageData} 处理后的图像数据
 */
function applyFilters(imageData, brightness, contrast) {
  const data = new Uint8ClampedArray(imageData.data);
  const brightnessValue = brightness / 100; // 转换为 -1 到 1
  const contrastValue = contrast / 100; // 转换为 0 到 2
  
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];
    
    // 应用对比度
    r = ((r - 128) * contrastValue) + 128;
    g = ((g - 128) * contrastValue) + 128;
    b = ((b - 128) * contrastValue) + 128;
    
    // 应用亮度
    r = r + (brightnessValue * 255);
    g = g + (brightnessValue * 255);
    b = b + (brightnessValue * 255);
    
    // 限制值在 0-255 范围内
    data[i] = Math.max(0, Math.min(255, r));
    data[i + 1] = Math.max(0, Math.min(255, g));
    data[i + 2] = Math.max(0, Math.min(255, b));
  }
  
  return new ImageData(data, imageData.width, imageData.height);
}

/**
 * 从图片数据渲染像素点阵（实时参数版本）
 * @param {Uint8ClampedArray} data - 图片像素数据
 * @param {number} width - 图片宽度
 * @param {number} height - 图片高度
 */
function renderFromImageDataRealtime(data, width, height) {
  const COLS = parseInt(colsR.value, 10);
  const ROWS = parseInt(rowsR.value, 10);
  
  // 计算原始画布尺寸（如果还没有设置，且不是视频模式）
  if (originalCanvasWidth === 800 && originalCanvasHeight === 600 && !isVideoMode) {
    const cellSize = Math.floor(Math.min(1000 / COLS, 1000 / ROWS));
    originalCanvasWidth = COLS * cellSize;
    originalCanvasHeight = ROWS * cellSize;
  }
  
  // 应用当前缩放
  const newWidth = Math.round(originalCanvasWidth * (currentZoom / 100));
  const newHeight = Math.round(originalCanvasHeight * (currentZoom / 100));
  cv.width = newWidth;
  cv.height = newHeight;
  
  // 更新缩放控制面板显示
  zoomVal.textContent = currentZoom;
  zoomSlider.value = currentZoom;
  
  const cellW = cv.width / COLS;
  const cellH = cv.height / ROWS;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;

  // 绘制背景
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, cv.width, cv.height);

  // 渲染像素点阵
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const cx = x * cellW;
      const cy = y * cellH;
      
      // 计算采样区域
      const sampleX = Math.floor((x / COLS) * width);
      const sampleY = Math.floor((y / ROWS) * height);
      const pixelIndex = (sampleY * width + sampleX) * 4;
      
      const r = data[pixelIndex];
      const g = data[pixelIndex + 1];
      const b = data[pixelIndex + 2];
      const weight = luma(r, g, b);
      
      if (useRisoEffect) {
        // 使用Riso印刷效果
        try {
          drawRisoPattern(cx, cy, cellW, cellH, weight, useTile, risoLayer2Color, risoLayer3Color);
        } catch (error) {
          console.error('Riso效果渲染错误:', error);
          drawTile(useTile, cx, cy, cellW, cellH, weight, fgColor);
        }
      } else {
        // 使用单一图案
        drawTile(useTile, cx, cy, cellW, cellH, weight, fgColor);
      }
    }
  }
}

/**
 * 从图片数据渲染像素点阵
 * @param {Uint8ClampedArray} data - 图片像素数据
 * @param {number} width - 图片宽度
 * @param {number} height - 图片高度
 */
function renderFromImageData(data, width, height) {
  const COLS = parseInt(colsR.value, 10);
  const ROWS = parseInt(rowsR.value, 10);

  let sampleW = COLS,
    sampleH = ROWS;
  if (lockAR.checked) {
    const ar = width / height;
    sampleW = COLS;
    sampleH = Math.round(COLS / ar);
    if (sampleH > ROWS) {
      sampleH = ROWS;
      sampleW = Math.round(ROWS * ar);
    }
  }

  // 创建采样canvas
  const tmp = document.createElement("canvas");
  tmp.width = sampleW;
  tmp.height = sampleH;
  const tctx = tmp.getContext("2d");
  
  // 将原图缩放到采样尺寸
  tctx.drawImage(
    isVideoMode ? video : imgBitmap, 
    0, 0, width, height,
    0, 0, sampleW, sampleH
  );
  
  // 获取采样数据并应用滤镜
  let sampledImageData = tctx.getImageData(0, 0, sampleW, sampleH);
  const brightnessValue = parseInt(brightness.value, 10);
  const contrastValue = parseInt(contrast.value, 10);
  
  // 应用滤镜效果
  sampledImageData = applyFilters(sampledImageData, brightnessValue, contrastValue);
  const sampledData = sampledImageData.data;

  const cellSize = Math.floor(Math.min(1000 / sampleW, 1000 / sampleH));
  originalCanvasWidth = sampleW * cellSize;
  originalCanvasHeight = sampleH * cellSize;
  
  // 应用当前缩放
  const newWidth = Math.round(originalCanvasWidth * (currentZoom / 100));
  const newHeight = Math.round(originalCanvasHeight * (currentZoom / 100));
  cv.width = newWidth;
  cv.height = newHeight;
  
  // 更新缩放控制面板显示
  zoomVal.textContent = currentZoom;
  zoomSlider.value = currentZoom;

  ctx.fillStyle = bg.value;
  ctx.fillRect(0, 0, cv.width, cv.height);

  const useTile = tileSel.value;
  const fgColor = fg.value;
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;

  for (let y = 0; y < sampleH; y++) {
    for (let x = 0; x < sampleW; x++) {
      const i = (y * sampleW + x) * 4;
      const r = sampledData[i],
        g = sampledData[i + 1],
        b = sampledData[i + 2];
      let w = luma(r, g, b);
      // 使用缩放后的画布尺寸计算像素格位置
      const cx = x * (cv.width / sampleW),
        cy = y * (cv.height / sampleH);
      
      // 计算缩放后的像素格大小
      const scaledCellSize = cv.width / sampleW;
      const scaledCellHeight = cv.height / sampleH;
      
      if (useRisoEffect) {
        // 使用Riso印刷效果
        try {
          drawRisoPattern(cx, cy, scaledCellSize, scaledCellHeight, w, useTile, risoLayer2Color, risoLayer3Color);
        } catch (error) {
          console.error('Riso效果渲染错误:', error);
          drawTile(useTile, cx, cy, scaledCellSize, scaledCellHeight, w, fgColor);
        }
      } else {
        // 使用单一图案
        drawTile(useTile, cx, cy, scaledCellSize, scaledCellHeight, w, fgColor);
      }
    }
  }
}

/**
 * SVG渲染函数
 */
async function renderSVG() {
  console.log('开始SVG渲染');
  // 清空SVG
  svg.innerHTML = '';
  
  // 根据图片比例计算SVG尺寸
  if (imgBitmap) {
    console.log('图片存在，计算SVG尺寸');
    const imgAspectRatio = imgBitmap.width / imgBitmap.height;
    const containerAspectRatio = 800 / 600;
    
    if (imgAspectRatio > containerAspectRatio) {
      // 图片更宽，以宽度为基准
      currentSvgWidth = 800;
      currentSvgHeight = 800 / imgAspectRatio;
    } else {
      // 图片更高，以高度为基准
      currentSvgHeight = 600;
      currentSvgWidth = 600 * imgAspectRatio;
    }
  } else {
    currentSvgWidth = 800;
    currentSvgHeight = 600;
  }
  
  // 重新设置SVG尺寸
  svg.setAttribute("width", currentSvgWidth);
  svg.setAttribute("height", currentSvgHeight);
  svg.setAttribute("viewBox", `0 0 ${currentSvgWidth} ${currentSvgHeight}`);
  
  if (!imgBitmap) {
    // 添加提示文本
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", 20);
    text.setAttribute("y", 30);
    text.setAttribute("fill", "#999");
    text.setAttribute("font-family", "Arial, sans-serif");
    text.setAttribute("font-size", "16");
    text.textContent = "请先上传图片或视频";
    svg.appendChild(text);
    return;
  }
  
  const cols = parseInt(colsR.value);
  const rows = parseInt(rowsR.value);
  const cellW = currentSvgWidth / cols;
  const cellH = currentSvgHeight / rows;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const bgColor = bg.value;
  
  // 绘制背景
  const background = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  background.setAttribute("x", 0);
  background.setAttribute("y", 0);
  background.setAttribute("width", currentSvgWidth);
  background.setAttribute("height", currentSvgHeight);
  background.setAttribute("fill", bgColor);
  svg.appendChild(background);
  
  // 获取图像数据
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = cols;
  tempCanvas.height = rows;
  const tempCtx = tempCanvas.getContext("2d");
  tempCtx.drawImage(imgBitmap, 0, 0, cols, rows);
  const imgData = tempCtx.getImageData(0, 0, cols, rows);
  
  // 检查是否启用Riso效果
  const useRisoEffect = useRiso.checked;
  const risoLayer2Color = risoLayer2.value;
  const risoLayer3Color = risoLayer3.value;
  
  if (useRisoEffect) {
    console.log('绘制SVG Riso效果');
    // 绘制Riso印刷效果
    drawSVGRisoPattern(0, 0, currentSvgWidth, currentSvgHeight, useTile, risoLayer2Color, risoLayer3Color, imgData, cols, rows, cellW, cellH);
  } else {
    console.log('绘制SVG普通像素格');
    // 绘制普通像素格
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cx = x * cellW;
        const cy = y * cellH;
        
        const pixelIndex = (y * cols + x) * 4;
        const r = imgData.data[pixelIndex];
        const g = imgData.data[pixelIndex + 1];
        const b = imgData.data[pixelIndex + 2];
        const weight = luma(r, g, b);
        
        drawSVGTile(useTile, cx, cy, cellW, cellH, weight, fgColor);
      }
    }
  }
  console.log('SVG渲染完成');
}

/**
 * 主渲染函数
 */
async function render() {
  // 确保抗锯齿被禁用
  ctx.imageSmoothingEnabled = false;
  
  if (isVideoMode) {
    renderVideoFrame();
    return;
  }
  
  if (!imgBitmap) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#999";
    ctx.fillText("请先上传图片或视频", 20, 30);
    return;
  }

  // 创建临时canvas获取图片数据
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = imgBitmap.width;
  tempCanvas.height = imgBitmap.height;
  const tempCtx = tempCanvas.getContext("2d");
  tempCtx.drawImage(imgBitmap, 0, 0);
  const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
  
  renderFromImageData(imageData.data, tempCanvas.width, tempCanvas.height);
}

/**
 * 重置视频模式
 */
function resetVideoMode() {
  isVideoMode = false;
  exportVideoBtn.style.display = "none";
  video.src = "";
  video.style.display = "none";
  
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
}

/**
 * 导出当前帧为PNG（3倍分辨率以获得更清晰的效果）
 */
exportBtn.onclick = () => {
  const exportScale = 3; // 3倍分辨率
  
  // 创建一个3倍大的临时canvas
  const exportCanvas = document.createElement('canvas');
  const exportCtx = exportCanvas.getContext('2d');
  
  // 设置为3倍尺寸
  exportCanvas.width = cv.width * exportScale;
  exportCanvas.height = cv.height * exportScale;
  
  // 禁用抗锯齿以保证清晰度
  exportCtx.imageSmoothingEnabled = false;
  
  // 将当前画布放大3倍绘制到临时canvas
  exportCtx.drawImage(cv, 0, 0, exportCanvas.width, exportCanvas.height);
  
  // 导出
  const link = document.createElement("a");
  const filename = isVideoMode ? "video-frame.png" : "mosaic.png";
  link.download = filename;
  link.href = exportCanvas.toDataURL("image/png", 1.0); // 最高质量
  link.click();
};

/**
 * 导出SVG格式
 */
function exportSVG() {
  if (!imgBitmap && !isVideoMode) {
    alert('请先上传图片或视频');
    return;
  }
  
  const svgElements = [];
  
  // 添加SVG头部
  svgElements.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${cv.width}" height="${cv.height}">`);
  svgElements.push(`<rect width="100%" height="100%" fill="${bg.value}"/>`);
  
  // 获取当前参数
  const COLS = parseInt(colsR.value, 10);
  const ROWS = parseInt(rowsR.value, 10);
  const cellW = cv.width / COLS;
  const cellH = cv.height / ROWS;
  const useTile = tileSel.value;
  const fgColor = fg.value;
  const useRisoEffect = useRiso.checked;
  
  let imgData = null;
  if (isVideoMode && video.src) {
    // 视频模式：从video元素获取当前帧
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = video.videoWidth || video.width;
    tempCanvas.height = video.videoHeight || video.height;
    tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);
    
    // 将视频帧缩放到COLS x ROWS尺寸
    const smallCanvas = document.createElement('canvas');
    const smallCtx = smallCanvas.getContext('2d');
    smallCanvas.width = COLS;
    smallCanvas.height = ROWS;
    smallCtx.drawImage(tempCanvas, 0, 0, COLS, ROWS);
    imgData = smallCtx.getImageData(0, 0, COLS, ROWS);
  } else if (imgBitmap) {
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = COLS;
    tempCanvas.height = ROWS;
    tempCtx.drawImage(imgBitmap, 0, 0, COLS, ROWS);
    imgData = tempCtx.getImageData(0, 0, COLS, ROWS);
  }
  
  // 遍历所有像素格
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      let weight = 0.5;
      if (imgData) {
        const dataIndex = (y * COLS + x) * 4;
        const r = imgData.data[dataIndex];
        const g = imgData.data[dataIndex + 1];
        const b = imgData.data[dataIndex + 2];
        weight = luma(r, g, b);
      }
      
      const cellX = x * cellW;
      const cellY = y * cellH;
      
      if (useRisoEffect) {
        // Riso效果：两层叠加
        const layer2Color = risoLayer2.value;
        const layer3Color = risoLayer3.value;
        const layer2XOffset = parseInt(layer2X.value) || 0;
        const layer2YOffset = parseInt(layer2Y.value) || 0;
        const layer3XOffset = parseInt(layer3X.value) || 0;
        const layer3YOffset = parseInt(layer3Y.value) || 0;
        const layer2ScaleValue = (parseInt(layer2Scale.value) || 100) / 100;
        const layer3ScaleValue = (parseInt(layer3Scale.value) || 100) / 100;
        const layer2OpacityValue = (parseInt(layer2Opacity.value) || 100) / 100;
        const layer3OpacityValue = (parseInt(layer3Opacity.value) || 100) / 100;
        const reversedWeight = 1 - weight;
        
        // 绘制第三层（底层）
        svgElements.push(drawTileSVG(useTile, cellX + layer3XOffset, cellY + layer3YOffset, cellW * layer3ScaleValue, cellH * layer3ScaleValue, reversedWeight, layer3Color, layer3OpacityValue));
        
        // 绘制第二层（顶层）
        svgElements.push(drawTileSVG(useTile, cellX + layer2XOffset, cellY + layer2YOffset, cellW * layer2ScaleValue, cellH * layer2ScaleValue, weight, layer2Color, layer2OpacityValue));
      } else {
        // 单一图案
        svgElements.push(drawTileSVG(useTile, cellX, cellY, cellW, cellH, weight, fgColor, 1));
      }
    }
  }
  
  svgElements.push('</svg>');
  
  // 下载SVG文件
  const svgContent = svgElements.join('\n');
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = isVideoMode ? 'video-frame.svg' : 'mosaic.svg';
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * 绘制单个像素格的SVG
 */
function drawTileSVG(kind, x, y, w, h, weight, color, opacity = 1) {
  if (kind === 'rect') {
    const ww = w * weight;
    const hh = h * weight;
    const ox = x + (w - ww) / 2;
    const oy = y + (h - hh) / 2;
    return `<rect x="${ox}" y="${oy}" width="${ww}" height="${hh}" fill="${color}" opacity="${opacity}"/>`;
  }
  
  if (kind === 'circle') {
    const r = 0.5 * Math.min(w, h) * weight;
    const cx = x + w / 2;
    const cy = y + h / 2;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
  }
  
  if (kind === 'triangle') {
    const scale = weight;
    const x1 = x + w / 2;
    const y1 = y + (1 - scale) * h;
    const x2 = x + (1 - scale) * w / 2;
    const y2 = y + h - (1 - scale) * h / 2;
    const x3 = x + w - (1 - scale) * w / 2;
    const y3 = y + h - (1 - scale) * h / 2;
    return `<polygon points="${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="${color}" opacity="${opacity}"/>`;
  }
  
  if (kind === 'line') {
    const lines = Math.max(1, Math.round(6 * weight));
    const margin = w * 0.15;
    const gap = (w - margin * 2) / (lines - 1 || 1);
    const lineWidth = Math.max(1, Math.round(2 * weight));
    const strokeWidth = lineWidth / 2;
    
    const linesGroup = [];
    for (let i = 0; i < lines; i++) {
      const lx = x + margin + i * gap;
      linesGroup.push(`<line x1="${lx}" y1="${y + 4}" x2="${lx}" y2="${y + h - 4}" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`);
    }
    return linesGroup.join('\n');
  }
  
  return '';
}


/**
 * 导出视频帧
 */
exportVideoBtn.onclick = () => {
  if (!isVideoMode) return;
  exportBtn.click();
};

// 列数改变时，自动调整行数
colsR.oninput = () => {
  // 限制列数在20-300范围内
  const colsValue = parseInt(colsR.value);
  if (colsValue < 20) {
    colsR.value = 20;
  } else if (colsValue > 300) {
    colsR.value = 300;
  }
  
  if (imageAspectRatio && lockAR.checked) {
    const newRows = Math.round(parseInt(colsR.value) / imageAspectRatio);
    rowsR.value = Math.max(15, Math.min(200, newRows));
  }
  
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

// 行数改变时，自动调整列数
rowsR.oninput = () => {
  // 限制行数在15-200范围内
  const rowsValue = parseInt(rowsR.value);
  if (rowsValue < 15) {
    rowsR.value = 15;
  } else if (rowsValue > 200) {
    rowsR.value = 200;
  }
  
  if (imageAspectRatio && lockAR.checked) {
    const newCols = Math.round(parseInt(rowsR.value) * imageAspectRatio);
    colsR.value = Math.max(20, Math.min(300, newCols));
  }
  
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};


// Riso印刷效果控制
useRiso.onchange = () => {
  const isEnabled = useRiso.checked;
  risoControls.style.display = isEnabled ? "block" : "none";
  risoControls2.style.display = isEnabled ? "block" : "none";
  
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};



// 颜色选择器与十六进制输入框双向同步
fg.onchange = () => {
  fgHex.value = fg.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

bg.onchange = () => {
  bgHex.value = bg.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

fgHex.oninput = () => {
  const hexValue = fgHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    fg.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

bgHex.oninput = () => {
  const hexValue = bgHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    bg.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

// Riso层颜色选择器与十六进制输入框双向同步

risoLayer2.onchange = () => {
  risoLayer2Hex.value = risoLayer2.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};



risoLayer2Hex.oninput = () => {
  const hexValue = risoLayer2Hex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer2.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

risoLayer3.onchange = () => {
  risoLayer3Hex.value = risoLayer3.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer3Hex.oninput = () => {
  const hexValue = risoLayer3Hex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer3.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};



// 十六进制输入框变化时同步到颜色选择器
fgHex.oninput = () => {
  if (/^#[0-9A-Fa-f]{6}$/.test(fgHex.value)) {
    fg.value = fgHex.value;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

bgHex.oninput = () => {
  if (/^#[0-9A-Fa-f]{6}$/.test(bgHex.value)) {
    bg.value = bgHex.value;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};


risoLayer2Hex.oninput = () => {
  if (/^#[0-9A-Fa-f]{6}$/.test(risoLayer2Hex.value)) {
    risoLayer2.value = risoLayer2Hex.value;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};




risoLayer3Hex.oninput = () => {
  if (/^#[0-9A-Fa-f]{6}$/.test(risoLayer3Hex.value)) {
    risoLayer3.value = risoLayer3Hex.value;
    if (isVideoMode) {
      renderVideoFrame();
  } else {
      render();
    }
  }
};




// 滤镜控件值更新
brightness.oninput = () => {
  brightnessVal.textContent = brightness.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

contrast.oninput = () => {
  contrastVal.textContent = contrast.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

// 其他控件变化时重新渲染
[tileSel, lockAR].forEach((c) => {
  c.onchange = () => {
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  };
});

// 视频结束处理 - 由于设置了循环播放，不需要特殊处理

// 折叠卡片功能
function initCollapsibleCards() {
  const collapsibleCards = document.querySelectorAll('.collapsible');
  
  collapsibleCards.forEach(card => {
    const header = card.querySelector('.collapsible-header');
    
    if (header) {
      header.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // 如果当前卡片已展开，则收起
        if (card.classList.contains('expanded')) {
          card.classList.remove('expanded');
          currentExpandedCard = null;
        } else {
          // 收起其他已展开的卡片
          if (currentExpandedCard && currentExpandedCard !== card) {
            currentExpandedCard.classList.remove('expanded');
          }
          
          // 展开当前卡片
          card.classList.add('expanded');
          currentExpandedCard = card;
        }
      });
    }
  });
}

// 初始化折叠卡片
document.addEventListener('DOMContentLoaded', () => {
initCollapsibleCards();
// 强制保持侧边栏固定位置
const sidebarContainer = document.getElementById('sidebar-container');
if (sidebarContainer) {
  // 强制设置容器样式
  sidebarContainer.style.position = 'fixed';
  sidebarContainer.style.top = '0';
  sidebarContainer.style.left = '0';
  sidebarContainer.style.width = '320px';
  sidebarContainer.style.height = '100vh';
  sidebarContainer.style.zIndex = '9999';
  sidebarContainer.style.background = '#ffffff';
  sidebarContainer.style.borderRight = '1px solid #e2e8f0';
  sidebarContainer.style.boxSizing = 'border-box';
  sidebarContainer.style.overflowY = 'auto';
  
  // 定时检查并强制保持固定位置
  setInterval(() => {
    if (sidebarContainer.style.position !== 'fixed') {
      sidebarContainer.style.position = 'fixed';
      sidebarContainer.style.top = '0';
      sidebarContainer.style.left = '0';
      sidebarContainer.style.width = '320px';
      sidebarContainer.style.height = '100vh';
      sidebarContainer.style.zIndex = '9999';
    }
  }, 50);
  
  // 使用MutationObserver监控样式变化
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
        // 如果样式被修改，立即恢复固定定位
        sidebarContainer.style.position = 'fixed';
        sidebarContainer.style.top = '0';
        sidebarContainer.style.left = '0';
        sidebarContainer.style.width = '320px';
        sidebarContainer.style.height = '100vh';
        sidebarContainer.style.zIndex = '9999';
      }
    });
  });
  
  observer.observe(sidebarContainer, {
    attributes: true,
    attributeFilter: ['style', 'class']
  });
}
});

// Riso层控制元素事件监听器

// 第二层控制
layer2X.oninput = () => {
  layer2XVal.textContent = layer2X.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer2Y.oninput = () => {
  layer2YVal.textContent = layer2Y.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer2Scale.oninput = () => {
  layer2ScaleVal.textContent = layer2Scale.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer2Opacity.oninput = () => {
  layer2OpacityVal.textContent = layer2Opacity.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};


// 第三层控制
layer3X.oninput = () => {
  layer3XVal.textContent = layer3X.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer3Y.oninput = () => {
  layer3YVal.textContent = layer3Y.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer3Scale.oninput = () => {
  layer3ScaleVal.textContent = layer3Scale.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

layer3Opacity.oninput = () => {
  layer3OpacityVal.textContent = layer3Opacity.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

// 渐变控制事件监听器
// 第二层颜色模式控制
document.querySelectorAll('input[name="layer2ColorMode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const isGradient = radio.value === 'gradient';
    risoLayer2GradientControls.style.display = isGradient ? "block" : "none";
    if (isGradient) {
      risoLayer2SolidControls.style.setProperty('display', 'none', 'important');
    } else {
      risoLayer2SolidControls.style.setProperty('display', 'flex', 'important');
    }
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  });
});

risoLayer2Start.onchange = () => {
  risoLayer2StartHex.value = risoLayer2Start.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer2End.onchange = () => {
  risoLayer2EndHex.value = risoLayer2End.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer2StartHex.oninput = () => {
  const hexValue = risoLayer2StartHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer2Start.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

risoLayer2EndHex.oninput = () => {
  const hexValue = risoLayer2EndHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer2End.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

risoLayer2CenterX.oninput = () => {
  risoLayer2CenterXVal.textContent = risoLayer2CenterX.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer2CenterY.oninput = () => {
  risoLayer2CenterYVal.textContent = risoLayer2CenterY.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

// 第三层颜色模式控制
document.querySelectorAll('input[name="layer3ColorMode"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const isGradient = radio.value === 'gradient';
    risoLayer3GradientControls.style.display = isGradient ? "block" : "none";
    if (isGradient) {
      risoLayer3SolidControls.style.setProperty('display', 'none', 'important');
    } else {
      risoLayer3SolidControls.style.setProperty('display', 'flex', 'important');
    }
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  });
});

risoLayer3Start.onchange = () => {
  risoLayer3StartHex.value = risoLayer3Start.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer3End.onchange = () => {
  risoLayer3EndHex.value = risoLayer3End.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer3StartHex.oninput = () => {
  const hexValue = risoLayer3StartHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer3Start.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

risoLayer3EndHex.oninput = () => {
  const hexValue = risoLayer3EndHex.value;
  if (/^#[0-9A-Fa-f]{6}$/.test(hexValue)) {
    risoLayer3End.value = hexValue;
    if (isVideoMode) {
      renderVideoFrame();
    } else {
      render();
    }
  }
};

risoLayer3CenterX.oninput = () => {
  risoLayer3CenterXVal.textContent = risoLayer3CenterX.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

risoLayer3CenterY.oninput = () => {
  risoLayer3CenterYVal.textContent = risoLayer3CenterY.value;
  if (isVideoMode) {
    renderVideoFrame();
  } else {
    render();
  }
};

// 动画预设控制
animationPreset.onchange = () => {
  const selectedPreset = animationPreset.value;
  if (selectedPreset === 'none') {
    animationButtons.style.display = 'none';
    stopAnimation(); // 停止当前动画
  } else {
    animationButtons.style.display = 'block';
  }
};

// 播放动画按钮
playAnimationBtn.onclick = () => {
  if (isAnimationPlaying) {
    stopAnimation();
  } else {
    startAnimation();
  }
};

// 停止动画按钮
stopAnimationBtn.onclick = () => {
  stopAnimation();
};

// 画布缩放控制事件监听器
zoomSlider.oninput = () => {
  const zoomPercent = parseInt(zoomSlider.value);
  applyCanvasZoom(zoomPercent);
};

zoomFitBtn.onclick = () => {
  fitToWindow();
};
