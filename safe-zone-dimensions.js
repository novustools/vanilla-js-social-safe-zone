/**
 * NovusTools - Vanilla JS Social Media Safe Zone Logic
 * Calculates exact safe pixel dimensions and UI overlay boundaries for 9:16 vertical videos.
 */

const PLATFORM_UI_CONSTRAINTS = {
    // Values represent the percentage of the screen blocked from each edge (top, right, bottom, left)
    tiktok: { top: 0.08, right: 0.15, bottom: 0.22, left: 0.02 },
    instagram_reels: { top: 0.10, right: 0.12, bottom: 0.20, left: 0.02 },
    youtube_shorts: { top: 0.05, right: 0.14, bottom: 0.25, left: 0.02 },
    snapchat: { top: 0.10, right: 0.10, bottom: 0.15, left: 0.05 },
    linkedin: { top: 0.08, right: 0.10, bottom: 0.18, left: 0.05 }
};

function calculateSafeZones(videoWidth = 1080, videoHeight = 1920, platform = 'tiktok') {
    const constraints = PLATFORM_UI_CONSTRAINTS[platform] || PLATFORM_UI_CONSTRAINTS.tiktok;

    // Calculate blocked pixels
    const blockedTop = Math.round(videoHeight * constraints.top);
    const blockedBottom = Math.round(videoHeight * constraints.bottom);
    const blockedRight = Math.round(videoWidth * constraints.right);
    const blockedLeft = Math.round(videoWidth * constraints.left);

    // Calculate Safe Area Dimensions
    const safeWidth = videoWidth - blockedLeft - blockedRight;
    const safeHeight = videoHeight - blockedTop - blockedBottom;

    // Subtitle Safe Box (Typically lower center, above the bottom UI constraints)
    const subtitleSafeZone = {
        yStart: videoHeight - blockedBottom - Math.round(videoHeight * 0.15), // 15% above the bottom UI
        yEnd: videoHeight - blockedBottom,
        xStart: blockedLeft + Math.round(safeWidth * 0.1), // 10% padding from left safe edge
        xEnd: videoWidth - blockedRight - Math.round(safeWidth * 0.1) // 10% padding from right safe edge
    };

    return {
        resolution: { width: videoWidth, height: videoHeight },
        platform: platform,
        safeArea: {
            width: safeWidth,
            height: safeHeight,
            margins: {
                top: blockedTop,
                right: blockedRight,
                bottom: blockedBottom,
                left: blockedLeft
            }
        },
        subtitleBoundingBox: subtitleSafeZone,
        isStandardVertical: (videoWidth / videoHeight).toFixed(2) === (9 / 16).toFixed(2)
    };
}

// Example Usage:
// const tiktokDimensions = calculateSafeZones(1080, 1920, 'tiktok');
// console.log("Safe Area Height for TikTok:", tiktokDimensions.safeArea.height, "px");
