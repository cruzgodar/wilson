var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Wilson_instances, _a, _Wilson_destroyed, _Wilson_canvasWidth, _Wilson_canvasHeight, _Wilson_lastCanvasWidth, _Wilson_lastCanvasHeight, _Wilson_canvasAspectRatio, _Wilson_worldWidth, _Wilson_worldHeight, _Wilson_worldCenterX, _Wilson_worldCenterY, _Wilson_nonFullscreenWorldWidth, _Wilson_nonFullscreenWorldHeight, _Wilson_minWorldWidth, _Wilson_maxWorldWidth, _Wilson_minWorldHeight, _Wilson_maxWorldHeight, _Wilson_minWorldX, _Wilson_maxWorldX, _Wilson_minWorldY, _Wilson_maxWorldY, _Wilson_onResizeCanvasCallback, _Wilson_useP3ColorSpace, _Wilson_needDraggablesContainerSizeUpdate, _Wilson_interactionCallbacks, _Wilson_needPanAndZoomUpdate, _Wilson_interactionOnPanAndZoom, _Wilson_lastInteractionTimes, _Wilson_lastInteractionTypes, _Wilson_numPreviousVelocities, _Wilson_lastVelocityFactors, _Wilson_lastPanVelocityX, _Wilson_lastPanVelocityY, _Wilson_lastZoomVelocity, _Wilson_lastPanVelocitiesX, _Wilson_lastPanVelocitiesY, _Wilson_lastZoomVelocities, _Wilson_panVelocityX, _Wilson_panVelocityY, _Wilson_zoomVelocity, _Wilson_panFriction, _Wilson_zoomFriction, _Wilson_panVelocityThreshold, _Wilson_zoomVelocityThreshold, _Wilson_draggablesRadius, _Wilson_draggablesStatic, _Wilson_draggableCallbacks, _Wilson_draggablesContainerWidth, _Wilson_draggablesContainerHeight, _Wilson_draggablesContainerRestrictedWidth, _Wilson_draggablesContainerRestrictedHeight, _Wilson_currentlyFullscreen, _Wilson_fullscreenOldScroll, _Wilson_fullscreenOldHtmlBackground, _Wilson_htmlBackgroundOwner, _Wilson_isIos, _Wilson_fullscreenCanvasRect, _Wilson_fullscreenInitialWindowInnerWidth, _Wilson_fullscreenInitialWindowInnerHeight, _Wilson_fullscreenFillScreen, _Wilson_externalFullscreenOldFillScreen, _Wilson_externalFullscreenActive, _Wilson_fullscreenUseButton, _Wilson_fullscreenEnterFullscreenButton, _Wilson_fullscreenExitFullscreenButton, _Wilson_fullscreenEnterFullscreenButtonIconPath, _Wilson_fullscreenExitFullscreenButtonIconPath, _Wilson_oldHtmlCssText, _Wilson_draggables, _Wilson_draggableDefaultId, _Wilson_currentMouseDraggableId, _Wilson_useResetButton, _Wilson_resetButton, _Wilson_resetButtonTimeoutId, _Wilson_resetButtonIconPath, _Wilson_defaultWorldCenterX, _Wilson_defaultWorldCenterY, _Wilson_defaultWorldWidth, _Wilson_defaultWorldHeight, _Wilson_defaultDraggableLocations, _Wilson_appletContainer, _Wilson_canvasContainer, _Wilson_draggablesContainer, _Wilson_fullscreenContainer, _Wilson_fullscreenContainerLocation, _Wilson_metaThemeColorElement, _Wilson_oldMetaThemeColor, _Wilson_salt, _Wilson_getDefaultWorldSize, _Wilson_onResizeWindow, _Wilson_handleKeydownEvent, _Wilson_resizeCanvas, _Wilson_zeroVelocities, _Wilson_setLastZoomVelocity, _Wilson_setLastPanVelocity, _Wilson_setZoomVelocity, _Wilson_setPanVelocity, _Wilson_currentlyDragging, _Wilson_currentlyPinching, _Wilson_currentlyWheeling, _Wilson_currentlyWheelingTimeoutId, _Wilson_ignoreTouchendCooldown, _Wilson_atMaxWorldSize, _Wilson_atMinWorldSize, _Wilson_lastInteractionRow, _Wilson_lastInteractionCol, _Wilson_lastInteractionRow2, _Wilson_lastInteractionCol2, _Wilson_clampWorldCoordinates, _Wilson_getPanOverscroll, _Wilson_getZoomOverscroll, _Wilson_onMousedown, _Wilson_onMouseup, _Wilson_onMouseenter, _Wilson_onMouseleave, _Wilson_onMousemove, _Wilson_updateFromPinching, _Wilson_onTouchstart, _Wilson_onTouchend, _Wilson_onTouchmove, _Wilson_zoomFixedPoint, _Wilson_zoomCanvas, _Wilson_onWheel, _Wilson_animationFrameLoopPaused, _Wilson_lastPanAndZoomTimestamp, _Wilson_animationFrameLoop, _Wilson_initInteraction, _Wilson_documentDraggableMousemoveListener, _Wilson_documentDraggableMouseupListener, _Wilson_initDraggables, _Wilson_setDraggables, _Wilson_draggableOnMousedown, _Wilson_draggableOnMouseup, _Wilson_draggableOnMousemove, _Wilson_draggableOnTouchstart, _Wilson_draggableOnTouchend, _Wilson_draggableOnTouchmove, _Wilson_updateDraggablesContainerSize, _Wilson_updateDraggablesLocation, _Wilson_initFullscreen, _Wilson_initResetButton, _Wilson_preventGestures, _Wilson_canvasOldWidth, _Wilson_canvasOldWidthStyle, _Wilson_canvasOldHeightStyle, _Wilson_enterFullscreen, _Wilson_addEnterFullscreenFillScreenTransitionStyle, _Wilson_syncFullscreenHiddenElements, _Wilson_fullscreenTransitionElementRect, _Wilson_measureFullscreenTransitionElements, _Wilson_addFullscreenHiddenElementTransitionStyle, _Wilson_exitFullscreen, _Wilson_addExitFullscreenFillScreenTransitionStyle, _Wilson_addBrowserBarTintElement, _Wilson_refreshBrowserBarTint, _Wilson_interpolatePageToWorld, _WilsonGL_instances, _b, _WilsonGL_useWebGL2, _WilsonGL_shaderPrograms, _WilsonGL_shaderProgramSources, _WilsonGL_destroyedGPU, _WilsonGL_uniforms, _WilsonGL_tileUniforms, _WilsonGL_foveaUniforms, _WilsonGL_positionAttribute, _WilsonGL_useXRButton, _WilsonGL_xrButtonIconPath, _WilsonGL_xrButton, _WilsonGL_xrButtonImg, _WilsonGL_xrButtonText, _WilsonGL_xrIsSupportedNow, _WilsonGL_renderXRFrame, _WilsonGL_xrData, _WilsonGL_xrRequiredFeatures, _WilsonGL_xrOptionalFeatures, _WilsonGL_xrFramebufferScale, _WilsonGL_createXRBaseLayer, _WilsonGL_xrTargetFrameRate, _WilsonGL_lastXRTime, _WilsonGL_enteringXR, _WilsonGL_xrFoveation, _WilsonGL_xrFoveationResolution, _WilsonGL_xrFoveationTargets, _WilsonGL_xrFoveationResolve, _WilsonGL_xrEyeTarget, _WilsonGL_xrFoveaCenter, _WilsonGL_xrFoveaStrength, _WilsonGL_debugFoveationOnCanvas, _WilsonGL_debugFoveationCenter, _WilsonGL_canvasFoveationTarget, _WilsonGL_xrCallbacks, _WilsonGL_xrControllerData, _WilsonGL_xrControllerList, _WilsonGL_xrViewport, _WilsonGL_logShaderSource, _WilsonGL_initXR, _WilsonGL_lastReportedXRAvailability, _WilsonGL_checkXRSupport, _WilsonGL_onDeviceChange, _WilsonGL_onPageFocus, _WilsonGL_setXRButtonLoading, _WilsonGL_initXRButton, _WilsonGL_drawFrameRequestedWhilePending, _WilsonGL_warnedAboutMissingPrograms, _WilsonGL_numShaders, _WilsonGL_currentShaderId, _WilsonGL_currentProgram, _WilsonGL_parallelCompileSupported, _WilsonGL_pendingShaders, _WilsonGL_pendingUniforms, _WilsonGL_pollPendingShadersScheduled, _WilsonGL_vertexShaderSource, _WilsonGL_injectFoveation, _WilsonGL_numPendingShaders_get, _WilsonGL_shaderReadyNow, _WilsonGL_schedulePollPendingShaders, _WilsonGL_pollPendingShaders, _WilsonGL_discardPendingShader, _WilsonGL_finalizeShader, _WilsonGL_gpuTimerExtension, _WilsonGL_gpuTimerUsesWebGL2Api, _WilsonGL_gpuTimerPool, _WilsonGL_gpuTimerPending, _WilsonGL_gpuTimerActive, _WilsonGL_gpuTimerDepth, _WilsonGL_lastGpuFrameTime, _WilsonGL_averageGpuFrameTime, _WilsonGL_maxPendingGpuTimers, _WilsonGL_initGpuTiming, _WilsonGL_createGpuTimerQuery, _WilsonGL_deleteGpuTimerQuery, _WilsonGL_destroyGpuTiming, _WilsonGL_restoreCurrentProgram, _WilsonGL_useProgram, _WilsonGL_setTileWindowForProgram, _WilsonGL_setTileWindow, _WilsonGL_setFoveationForProgram, _WilsonGL_setFoveation, _WilsonGL_getFoveationResolve, _WilsonGL_sizeFoveationTarget, _WilsonGL_deleteFoveationTarget, _WilsonGL_deleteFoveationTargets, _WilsonGL_deleteCanvasFoveationTarget, _WilsonGL_applyCanvasFoveation, _WilsonGL_resolveFoveatedEye, _WilsonGL_rebindCurrentTexture, _WilsonGL_framebuffers, _WilsonGL_textures, _WilsonGL_currentFramebufferId, _WilsonGL_currentTextureId, _WilsonGL_positionBuffers, _WilsonGL_shaders, _WilsonGL_highResRenderQueue, _WilsonGL_queueHighResRender, _WilsonGL_getHighResDimensions, _WilsonGL_getHighResTileSize, _WilsonGL_highResShadersReady, _WilsonGL_yieldToBrowser, _WilsonGL_renderHighResTiles, _WilsonGL_renderHighResTile, _WilsonGL_drawingBufferColorSpace_get, _WilsonGL_createHighResEncoder, _WilsonGL_createWorkerHighResEncoder, _WilsonGL_createMainThreadHighResEncoder, _WilsonGL_onXRFrame, _WilsonGL_onXRInputSourcesChange, _WilsonGL_syncXRControllers, _WilsonGL_createXRControllerData, _WilsonGL_readXRPoseMatrix, _WilsonGL_updateXRControllers, _WilsonGL_releaseXRControllerButtons, _WilsonGL_onXREnd, _WilsonGL_clearXRFunctions, _WilsonGL_applyXRTargetFrameRate;
const defaultInteractionCallbacks = {
    mousedown: ({ x, y, event }) => { },
    mouseup: ({ x, y, event }) => { },
    mouseenter: ({ x, y, event }) => { },
    mouseleave: ({ x, y, event }) => { },
    mousemove: ({ x, y, xDelta, yDelta, event }) => { },
    mousedrag: ({ x, y, xDelta, yDelta, event }) => { },
    touchstart: ({ x, y, event }) => { },
    touchend: ({ x, y, event }) => { },
    touchmove: ({ x, y, xDelta, yDelta, event }) => { },
    wheel: ({ x, y, scrollDelta, event }) => { },
};
const defaultDraggableCallbacks = {
    grab: ({ id, x, y, event }) => { },
    drag: ({ id, x, y, xDelta, yDelta, event }) => { },
    release: ({ id, x, y, event }) => { },
};
class Wilson {
    constructor(canvas, options) {
        var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24, _25, _26, _27, _28, _29, _30, _31, _32, _33, _34, _35, _36, _37, _38, _39;
        _Wilson_instances.add(this);
        _Wilson_destroyed.set(this, false);
        this.verbose = false;
        // Duplicated properties like this are effectively readonly. Whenever we
        // change the private version, we also change the public one.
        // Writing to the public version does nothing.
        _Wilson_canvasWidth.set(this, void 0);
        _Wilson_canvasHeight.set(this, void 0);
        _Wilson_lastCanvasWidth.set(this, void 0);
        _Wilson_lastCanvasHeight.set(this, void 0);
        _Wilson_canvasAspectRatio.set(this, void 0);
        _Wilson_worldWidth.set(this, void 0);
        _Wilson_worldHeight.set(this, void 0);
        _Wilson_worldCenterX.set(this, void 0);
        _Wilson_worldCenterY.set(this, void 0);
        _Wilson_nonFullscreenWorldWidth.set(this, void 0);
        _Wilson_nonFullscreenWorldHeight.set(this, void 0);
        _Wilson_minWorldWidth.set(this, void 0);
        _Wilson_maxWorldWidth.set(this, void 0);
        _Wilson_minWorldHeight.set(this, void 0);
        _Wilson_maxWorldHeight.set(this, void 0);
        _Wilson_minWorldX.set(this, void 0);
        _Wilson_maxWorldX.set(this, void 0);
        _Wilson_minWorldY.set(this, void 0);
        _Wilson_maxWorldY.set(this, void 0);
        _Wilson_onResizeCanvasCallback.set(this, void 0);
        _Wilson_useP3ColorSpace.set(this, void 0);
        _Wilson_needDraggablesContainerSizeUpdate.set(this, false);
        _Wilson_interactionCallbacks.set(this, void 0);
        this.usePanAndZoomRubberbanding = false;
        this.rubberbandingPanSoftness = 3.5;
        this.rubberbandingZoomSoftness = 2;
        this.disallowZooming = false;
        _Wilson_needPanAndZoomUpdate.set(this, false);
        _Wilson_interactionOnPanAndZoom.set(this, () => { });
        // Used to debounce mouse/touch events on hybrid devices.
        _Wilson_lastInteractionTimes.set(this, {
            grab: Date.now(),
            release: Date.now(),
        });
        _Wilson_lastInteractionTypes.set(this, {
            grab: "mouse",
            release: "mouse",
        });
        _Wilson_numPreviousVelocities.set(this, 4);
        _Wilson_lastVelocityFactors.set(this, []);
        _Wilson_lastPanVelocityX.set(this, 0);
        _Wilson_lastPanVelocityY.set(this, 0);
        _Wilson_lastZoomVelocity.set(this, 0);
        _Wilson_lastPanVelocitiesX.set(this, []);
        _Wilson_lastPanVelocitiesY.set(this, []);
        _Wilson_lastZoomVelocities.set(this, []);
        _Wilson_panVelocityX.set(this, 0);
        _Wilson_panVelocityY.set(this, 0);
        _Wilson_zoomVelocity.set(this, 0);
        _Wilson_panFriction.set(this, void 0);
        _Wilson_zoomFriction.set(this, void 0);
        _Wilson_panVelocityThreshold.set(this, 0.001);
        _Wilson_zoomVelocityThreshold.set(this, 0.001);
        _Wilson_draggablesRadius.set(this, void 0);
        _Wilson_draggablesStatic.set(this, void 0);
        _Wilson_draggableCallbacks.set(this, void 0);
        _Wilson_draggablesContainerWidth.set(this, 0);
        _Wilson_draggablesContainerHeight.set(this, 0);
        _Wilson_draggablesContainerRestrictedWidth.set(this, 0);
        _Wilson_draggablesContainerRestrictedHeight.set(this, 0);
        _Wilson_currentlyFullscreen.set(this, false);
        this.currentlyFullscreen = false;
        this.fullscreenRestoreScroll = false;
        _Wilson_fullscreenOldScroll.set(this, 0);
        _Wilson_fullscreenOldHtmlBackground.set(this, void 0);
        _Wilson_fullscreenCanvasRect.set(this, new DOMRect());
        _Wilson_fullscreenInitialWindowInnerWidth.set(this, window.innerWidth);
        _Wilson_fullscreenInitialWindowInnerHeight.set(this, window.innerHeight);
        _Wilson_fullscreenFillScreen.set(this, void 0);
        _Wilson_externalFullscreenOldFillScreen.set(this, false);
        _Wilson_externalFullscreenActive.set(this, false);
        _Wilson_fullscreenUseButton.set(this, void 0);
        _Wilson_fullscreenEnterFullscreenButton.set(this, null);
        _Wilson_fullscreenExitFullscreenButton.set(this, null);
        _Wilson_fullscreenEnterFullscreenButtonIconPath.set(this, void 0);
        _Wilson_fullscreenExitFullscreenButtonIconPath.set(this, void 0);
        _Wilson_oldHtmlCssText.set(this, "");
        _Wilson_draggables.set(this, {});
        this.draggables = {};
        _Wilson_draggableDefaultId.set(this, 0);
        _Wilson_currentMouseDraggableId.set(this, void 0);
        _Wilson_useResetButton.set(this, void 0);
        _Wilson_resetButton.set(this, null);
        _Wilson_resetButtonTimeoutId.set(this, void 0);
        _Wilson_resetButtonIconPath.set(this, void 0);
        this.onReset = () => { };
        _Wilson_defaultWorldCenterX.set(this, void 0);
        _Wilson_defaultWorldCenterY.set(this, void 0);
        _Wilson_defaultWorldWidth.set(this, void 0);
        _Wilson_defaultWorldHeight.set(this, void 0);
        _Wilson_defaultDraggableLocations.set(this, {});
        _Wilson_appletContainer.set(this, void 0);
        _Wilson_canvasContainer.set(this, void 0);
        _Wilson_draggablesContainer.set(this, void 0);
        _Wilson_fullscreenContainer.set(this, void 0);
        _Wilson_fullscreenContainerLocation.set(this, void 0);
        _Wilson_metaThemeColorElement.set(this, document.querySelector("meta[name='theme-color']"));
        _Wilson_oldMetaThemeColor.set(this, null);
        this.additionalFullscreenViewTransitionElements = [];
        _Wilson_salt.set(this, Date.now().toString(36) + Math.random().toString(36).slice(2));
        _Wilson_onResizeWindow.set(this, () => {
            const update = () => {
                if (__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") && __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")) {
                    // Resize the canvas to fill the screen but keep the same total number of pixels.
                    const windowAspectRatio = window.innerWidth / window.innerHeight;
                    const aspectRatioChange = windowAspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
                    this.canvas.style.width = "100vw";
                    this.canvas.style.height = "100vh";
                    // A sketchy hack to make rotating on iOS work properly.
                    requestAnimationFrame(() => this.canvas.style.height = "100%");
                    __classPrivateFieldSet(this, _Wilson_worldWidth, Math.max(__classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f") * aspectRatioChange, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f")), "f");
                    this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
                    __classPrivateFieldSet(this, _Wilson_worldHeight, Math.max(__classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f") / aspectRatioChange, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f")), "f");
                    this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
                    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
                    const width = Math.round(Math.sqrt(__classPrivateFieldGet(this, _Wilson_canvasWidth, "f") * __classPrivateFieldGet(this, _Wilson_canvasHeight, "f") * windowAspectRatio));
                    if (__classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_resizeCanvas).call(this, { width })) {
                        __classPrivateFieldGet(this, _Wilson_onResizeCanvasCallback, "f").call(this);
                    }
                }
                __classPrivateFieldSet(this, _Wilson_needDraggablesContainerSizeUpdate, true, "f");
            };
            update();
            setTimeout(update, 10);
            setTimeout(update, 50);
        });
        _Wilson_handleKeydownEvent.set(this, (e) => {
            if (e.key === "Escape" && __classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") && this.closeFullscreenWithEscape && !__classPrivateFieldGet(this, _Wilson_externalFullscreenActive, "f")) {
                e.preventDefault();
                e.stopPropagation();
                this.exitFullscreen();
            }
        });
        this.resizeCanvasGPU = () => { };
        _Wilson_currentlyDragging.set(this, false);
        _Wilson_currentlyPinching.set(this, false);
        _Wilson_currentlyWheeling.set(this, false);
        _Wilson_currentlyWheelingTimeoutId.set(this, -1);
        _Wilson_ignoreTouchendCooldown.set(this, 0);
        _Wilson_atMaxWorldSize.set(this, false);
        _Wilson_atMinWorldSize.set(this, false);
        _Wilson_lastInteractionRow.set(this, 0);
        _Wilson_lastInteractionCol.set(this, 0);
        _Wilson_lastInteractionRow2.set(this, 0);
        _Wilson_lastInteractionCol2.set(this, 0);
        _Wilson_zoomFixedPoint.set(this, [0, 0]);
        _Wilson_animationFrameLoopPaused.set(this, false);
        _Wilson_lastPanAndZoomTimestamp.set(this, -1);
        _Wilson_animationFrameLoop.set(this, (timestamp) => {
            if (__classPrivateFieldGet(this, _Wilson_animationFrameLoopPaused, "f") || __classPrivateFieldGet(this, _Wilson_destroyed, "f")) {
                return;
            }
            const timeElapsed = timestamp - __classPrivateFieldGet(this, _Wilson_lastPanAndZoomTimestamp, "f");
            __classPrivateFieldSet(this, _Wilson_lastPanAndZoomTimestamp, timestamp, "f");
            if (this.useInteractionForPanAndZoom) {
                __classPrivateFieldGet(this, _Wilson_lastZoomVelocities, "f").shift();
                __classPrivateFieldGet(this, _Wilson_lastZoomVelocities, "f").push(__classPrivateFieldGet(this, _Wilson_lastZoomVelocity, "f"));
                __classPrivateFieldSet(this, _Wilson_lastZoomVelocity, 0, "f");
                __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesX, "f").shift();
                __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesX, "f").push(__classPrivateFieldGet(this, _Wilson_lastPanVelocityX, "f"));
                __classPrivateFieldSet(this, _Wilson_lastPanVelocityX, 0, "f");
                __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesY, "f").shift();
                __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesY, "f").push(__classPrivateFieldGet(this, _Wilson_lastPanVelocityY, "f"));
                __classPrivateFieldSet(this, _Wilson_lastPanVelocityY, 0, "f");
                // It would seem like we should divide by timeElapsed,
                // but this is a lag compensation measure --- if we're dropping
                // frames, we increase the velocity factor so that the inertia effect
                // isn't halted so quickly.
                __classPrivateFieldGet(this, _Wilson_lastVelocityFactors, "f").shift();
                __classPrivateFieldGet(this, _Wilson_lastVelocityFactors, "f").push(Math.max(timeElapsed / (1000 / 60), 1));
                __classPrivateFieldSet(this, _Wilson_ignoreTouchendCooldown, Math.max(0, __classPrivateFieldGet(this, _Wilson_ignoreTouchendCooldown, "f") - timeElapsed), "f");
            }
            if (timeElapsed === 0 || timeElapsed > 10000) {
                if (!__classPrivateFieldGet(this, _Wilson_destroyed, "f")) {
                    requestAnimationFrame(__classPrivateFieldGet(this, _Wilson_animationFrameLoop, "f"));
                }
                return;
            }
            if (__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f")) {
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_zoomCanvas).call(this, 1 + __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") * 0.005);
                __classPrivateFieldSet(this, _Wilson_zoomVelocity, __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") * Math.pow(__classPrivateFieldGet(this, _Wilson_zoomFriction, "f"), timeElapsed / (1000 / 60)), "f");
                // Extra friction when zoom momentum pushes further past bounds.
                // Rate of 15 means velocity drops to ~22% in 0.1s, roughly 3x
                // faster than normal friction. Only damps velocity in the
                // direction of further overscroll.
                if (this.usePanAndZoomRubberbanding) {
                    const dt = timeElapsed / 1000;
                    const { tooLargeWidth, tooLargeHeight, tooSmallWidth, tooSmallHeight } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getZoomOverscroll).call(this);
                    // zoomVelocity > 0 means zooming out (world gets larger)
                    // zoomVelocity < 0 means zooming in (world gets smaller)
                    const pushingPastMax = __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") > 0
                        && (tooLargeWidth || tooLargeHeight);
                    const pushingPastMin = __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") < 0
                        && (tooSmallWidth || tooSmallHeight);
                    if (pushingPastMax || pushingPastMin) {
                        __classPrivateFieldSet(this, _Wilson_zoomVelocity, __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") * Math.exp(-15 * dt), "f");
                    }
                }
                if (Math.abs(__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f")) < __classPrivateFieldGet(this, _Wilson_zoomVelocityThreshold, "f")) {
                    __classPrivateFieldSet(this, _Wilson_zoomVelocity, 0, "f");
                }
            }
            if (__classPrivateFieldGet(this, _Wilson_panVelocityX, "f") || __classPrivateFieldGet(this, _Wilson_panVelocityY, "f")) {
                __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") + __classPrivateFieldGet(this, _Wilson_panVelocityX, "f"), "f");
                this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
                __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") + __classPrivateFieldGet(this, _Wilson_panVelocityY, "f"), "f");
                this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
                __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
                const frictionFactor = Math.pow(__classPrivateFieldGet(this, _Wilson_panFriction, "f"), timeElapsed / (1000 / 60));
                __classPrivateFieldSet(this, _Wilson_panVelocityX, __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") * frictionFactor, "f");
                __classPrivateFieldSet(this, _Wilson_panVelocityY, __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") * frictionFactor, "f");
                // Extra friction when pan momentum pushes further past bounds.
                if (this.usePanAndZoomRubberbanding) {
                    const dt = timeElapsed / 1000;
                    const { overX, overY, xSatisfiable, ySatisfiable } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getPanOverscroll).call(this);
                    const overscrollDamping = Math.exp(-15 * dt);
                    if (xSatisfiable) {
                        if ((overX > 0 && __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") > 0)
                            || (overX < 0 && __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") < 0)) {
                            __classPrivateFieldSet(this, _Wilson_panVelocityX, __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") * overscrollDamping, "f");
                        }
                    }
                    if (ySatisfiable) {
                        if ((overY > 0 && __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") > 0)
                            || (overY < 0 && __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") < 0)) {
                            __classPrivateFieldSet(this, _Wilson_panVelocityY, __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") * overscrollDamping, "f");
                        }
                    }
                }
                const totalPanVelocitySquared = __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") * __classPrivateFieldGet(this, _Wilson_panVelocityX, "f")
                    + __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") * __classPrivateFieldGet(this, _Wilson_panVelocityY, "f");
                const threshold = __classPrivateFieldGet(this, _Wilson_panVelocityThreshold, "f")
                    * Math.min(__classPrivateFieldGet(this, _Wilson_worldWidth, "f"), __classPrivateFieldGet(this, _Wilson_worldHeight, "f"));
                if (totalPanVelocitySquared < threshold * threshold) {
                    __classPrivateFieldSet(this, _Wilson_panVelocityX, 0, "f");
                    __classPrivateFieldSet(this, _Wilson_panVelocityY, 0, "f");
                }
            }
            if (__classPrivateFieldGet(this, _Wilson_needPanAndZoomUpdate, "f")) {
                __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, false, "f");
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this, timeElapsed / 1000);
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesLocation).call(this);
                __classPrivateFieldGet(this, _Wilson_interactionOnPanAndZoom, "f").call(this);
                this.showResetButton();
            }
            if (__classPrivateFieldGet(this, _Wilson_needDraggablesContainerSizeUpdate, "f")) {
                requestAnimationFrame(() => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesContainerSize).call(this));
                __classPrivateFieldSet(this, _Wilson_needDraggablesContainerSizeUpdate, false, "f");
            }
            if (!__classPrivateFieldGet(this, _Wilson_destroyed, "f")) {
                requestAnimationFrame(__classPrivateFieldGet(this, _Wilson_animationFrameLoop, "f"));
            }
        });
        _Wilson_documentDraggableMousemoveListener.set(this, (e) => {
            if (__classPrivateFieldGet(this, _Wilson_currentMouseDraggableId, "f") !== undefined) {
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnMousemove).call(this, e, __classPrivateFieldGet(this, _Wilson_currentMouseDraggableId, "f"));
            }
        });
        _Wilson_documentDraggableMouseupListener.set(this, (e) => {
            if (__classPrivateFieldGet(this, _Wilson_currentMouseDraggableId, "f") !== undefined) {
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnMouseup).call(this, e, __classPrivateFieldGet(this, _Wilson_currentMouseDraggableId, "f"));
            }
        });
        _Wilson_preventGestures.set(this, (e) => {
            e.preventDefault();
        });
        _Wilson_canvasOldWidth.set(this, 0);
        _Wilson_canvasOldWidthStyle.set(this, "");
        _Wilson_canvasOldHeightStyle.set(this, "");
        this.canvas = canvas;
        //@ts-expect-error
        canvas.wilson = this;
        const computedStyle = getComputedStyle(this.canvas);
        __classPrivateFieldSet(this, _Wilson_canvasAspectRatio, parseFloat(computedStyle.width) / parseFloat(computedStyle.height), "f");
        if (!__classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f") || __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f") <= 0 || __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f") === Infinity) {
            throw new Error("[Wilson] Could not get canvas aspect ratio. Check that the canvas has a nonzero width and height and is displayed on the page.");
        }
        if (options.canvasWidth === undefined && options.canvasHeight === undefined) {
            throw new Error("[Wilson] Exactly one of canvasWidth and canvasHeight must be specified.");
        }
        if (options.canvasWidth !== undefined) {
            __classPrivateFieldSet(this, _Wilson_canvasWidth, Math.round(options.canvasWidth), "f");
            this.canvasWidth = __classPrivateFieldGet(this, _Wilson_canvasWidth, "f");
            __classPrivateFieldSet(this, _Wilson_canvasHeight, Math.round(options.canvasWidth / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")), "f");
            this.canvasHeight = __classPrivateFieldGet(this, _Wilson_canvasHeight, "f");
        }
        else {
            __classPrivateFieldSet(this, _Wilson_canvasWidth, Math.round(options.canvasHeight * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")), "f");
            this.canvasWidth = __classPrivateFieldGet(this, _Wilson_canvasWidth, "f");
            __classPrivateFieldSet(this, _Wilson_canvasHeight, Math.round(options.canvasHeight), "f");
            this.canvasHeight = __classPrivateFieldGet(this, _Wilson_canvasHeight, "f");
        }
        __classPrivateFieldSet(this, _Wilson_lastCanvasWidth, __classPrivateFieldGet(this, _Wilson_canvasWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_lastCanvasHeight, __classPrivateFieldGet(this, _Wilson_canvasHeight, "f"), "f");
        this.canvas.setAttribute("width", __classPrivateFieldGet(this, _Wilson_canvasWidth, "f").toString());
        this.canvas.setAttribute("height", __classPrivateFieldGet(this, _Wilson_canvasHeight, "f").toString());
        const resizeObserver = new ResizeObserver(() => {
            __classPrivateFieldSet(this, _Wilson_needDraggablesContainerSizeUpdate, true, "f");
        });
        resizeObserver.observe(this.canvas);
        this.verbose = (_c = options.verbose) !== null && _c !== void 0 ? _c : false;
        if (options.worldWidth !== undefined && options.worldHeight !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldWidth, options.worldWidth, "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_worldHeight, options.worldHeight, "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        }
        else if (options.worldHeight !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldHeight, options.worldHeight, "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
            __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_worldHeight, "f") * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"), "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        }
        else if (options.worldWidth !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldWidth, options.worldWidth, "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"), "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        }
        else {
            __classPrivateFieldSet(this, _Wilson_worldWidth, Math.max(2, 2 * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")), "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_worldHeight, Math.max(2, 2 / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")), "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        }
        __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, __classPrivateFieldGet(this, _Wilson_worldWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, __classPrivateFieldGet(this, _Wilson_worldHeight, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_worldCenterX, (_d = options.worldCenterX) !== null && _d !== void 0 ? _d : 0, "f");
        this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        __classPrivateFieldSet(this, _Wilson_worldCenterY, (_e = options.worldCenterY) !== null && _e !== void 0 ? _e : 0, "f");
        this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        __classPrivateFieldSet(this, _Wilson_minWorldX, (_f = options.minWorldX) !== null && _f !== void 0 ? _f : -Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldX, (_g = options.maxWorldX) !== null && _g !== void 0 ? _g : Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_minWorldY, (_h = options.minWorldY) !== null && _h !== void 0 ? _h : -Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldY, (_j = options.maxWorldY) !== null && _j !== void 0 ? _j : Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldWidth, (options.minWorldX !== undefined && options.maxWorldX !== undefined)
            ? options.maxWorldX - options.minWorldX
            : (_k = options.maxWorldWidth) !== null && _k !== void 0 ? _k : Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_minWorldWidth, (_l = options.minWorldWidth) !== null && _l !== void 0 ? _l : 0, "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldHeight, (options.minWorldY !== undefined && options.maxWorldY !== undefined)
            ? options.maxWorldY - options.minWorldY
            : (_m = options.maxWorldHeight) !== null && _m !== void 0 ? _m : Infinity, "f");
        __classPrivateFieldSet(this, _Wilson_minWorldHeight, (_o = options.minWorldHeight) !== null && _o !== void 0 ? _o : 0, "f");
        if (__classPrivateFieldGet(this, _Wilson_minWorldX, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldX, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldY, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldY, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f")) {
            throw new Error("[Wilson] minWorldX and minWorldY must be less than maxWorldX and maxWorldY, repsectively");
        }
        this.clampWorldCoordinatesMode = (_p = options.clampWorldCoordinatesMode) !== null && _p !== void 0 ? _p : "one";
        __classPrivateFieldSet(this, _Wilson_defaultWorldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldWidth, __classPrivateFieldGet(this, _Wilson_worldWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldHeight, __classPrivateFieldGet(this, _Wilson_worldHeight, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_useResetButton, (_q = options.useResetButton) !== null && _q !== void 0 ? _q : false, "f");
        this.animateReset = (_r = options.animateReset) !== null && _r !== void 0 ? _r : true;
        if (options.useResetButton) {
            __classPrivateFieldSet(this, _Wilson_resetButtonIconPath, options.resetButtonIconPath, "f");
            this.onReset = (_s = options.onReset) !== null && _s !== void 0 ? _s : (() => { });
        }
        __classPrivateFieldSet(this, _Wilson_onResizeCanvasCallback, (_t = options === null || options === void 0 ? void 0 : options.onResizeCanvas) !== null && _t !== void 0 ? _t : (() => { }), "f");
        __classPrivateFieldSet(this, _Wilson_useP3ColorSpace, (_u = options.useP3ColorSpace) !== null && _u !== void 0 ? _u : true, "f");
        this.useP3ColorSpace = __classPrivateFieldGet(this, _Wilson_useP3ColorSpace, "f");
        this.reduceMotion = (_v = options.reduceMotion) !== null && _v !== void 0 ? _v : matchMedia("(prefers-reduced-motion: reduce)").matches;
        __classPrivateFieldSet(this, _Wilson_interactionCallbacks, { ...defaultInteractionCallbacks, ...(_w = options.interactionOptions) === null || _w === void 0 ? void 0 : _w.callbacks }, "f");
        this.useInteractionForPanAndZoom = (_y = (_x = options.interactionOptions) === null || _x === void 0 ? void 0 : _x.useForPanAndZoom) !== null && _y !== void 0 ? _y : false;
        __classPrivateFieldSet(this, _Wilson_panFriction, 0.875, "f");
        __classPrivateFieldSet(this, _Wilson_zoomFriction, 0.85, "f");
        if ((_z = options.interactionOptions) === null || _z === void 0 ? void 0 : _z.useForPanAndZoom) {
            __classPrivateFieldSet(this, _Wilson_interactionOnPanAndZoom, (_1 = (_0 = options.interactionOptions) === null || _0 === void 0 ? void 0 : _0.onPanAndZoom) !== null && _1 !== void 0 ? _1 : (() => { }), "f");
            __classPrivateFieldSet(this, _Wilson_panFriction, (_3 = (_2 = options.interactionOptions) === null || _2 === void 0 ? void 0 : _2.panFriction) !== null && _3 !== void 0 ? _3 : __classPrivateFieldGet(this, _Wilson_panFriction, "f"), "f");
            __classPrivateFieldSet(this, _Wilson_zoomFriction, (_5 = (_4 = options.interactionOptions) === null || _4 === void 0 ? void 0 : _4.zoomFriction) !== null && _5 !== void 0 ? _5 : __classPrivateFieldGet(this, _Wilson_zoomFriction, "f"), "f");
            if (((_6 = options.interactionOptions) === null || _6 === void 0 ? void 0 : _6.inertia) === false) {
                __classPrivateFieldSet(this, _Wilson_panFriction, 0, "f");
                __classPrivateFieldSet(this, _Wilson_zoomFriction, 0, "f");
                __classPrivateFieldSet(this, _Wilson_panVelocityThreshold, Infinity, "f");
                __classPrivateFieldSet(this, _Wilson_zoomVelocityThreshold, Infinity, "f");
            }
            this.usePanAndZoomRubberbanding = (_8 = (_7 = options.interactionOptions) === null || _7 === void 0 ? void 0 : _7.rubberbanding) !== null && _8 !== void 0 ? _8 : false;
            this.rubberbandingPanSoftness = (_10 = (_9 = options.interactionOptions) === null || _9 === void 0 ? void 0 : _9.rubberbandingPanSoftness) !== null && _10 !== void 0 ? _10 : 3.5;
            this.rubberbandingZoomSoftness = (_12 = (_11 = options.interactionOptions) === null || _11 === void 0 ? void 0 : _11.rubberbandingZoomSoftness) !== null && _12 !== void 0 ? _12 : 2;
            this.disallowZooming = (_14 = (_13 = options.interactionOptions) === null || _13 === void 0 ? void 0 : _13.disallowZooming) !== null && _14 !== void 0 ? _14 : false;
            __classPrivateFieldSet(this, _Wilson_lastVelocityFactors, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(1), "f");
            __classPrivateFieldSet(this, _Wilson_lastPanVelocitiesX, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
            __classPrivateFieldSet(this, _Wilson_lastPanVelocitiesY, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
            __classPrivateFieldSet(this, _Wilson_lastZoomVelocities, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
        }
        __classPrivateFieldSet(this, _Wilson_draggablesRadius, (_16 = (_15 = options.draggableOptions) === null || _15 === void 0 ? void 0 : _15.radius) !== null && _16 !== void 0 ? _16 : 12, "f");
        __classPrivateFieldSet(this, _Wilson_draggablesStatic, (_18 = (_17 = options.draggableOptions) === null || _17 === void 0 ? void 0 : _17.static) !== null && _18 !== void 0 ? _18 : false, "f");
        __classPrivateFieldSet(this, _Wilson_draggableCallbacks, { ...defaultDraggableCallbacks, ...(_19 = options.draggableOptions) === null || _19 === void 0 ? void 0 : _19.callbacks }, "f");
        __classPrivateFieldSet(this, _Wilson_fullscreenFillScreen, (_21 = (_20 = options.fullscreenOptions) === null || _20 === void 0 ? void 0 : _20.fillScreen) !== null && _21 !== void 0 ? _21 : false, "f");
        this.animateFullscreen = (_23 = (_22 = options.fullscreenOptions) === null || _22 === void 0 ? void 0 : _22.animate) !== null && _23 !== void 0 ? _23 : true;
        this.crossfadeFullscreen = (_25 = (_24 = options.fullscreenOptions) === null || _24 === void 0 ? void 0 : _24.crossfade) !== null && _25 !== void 0 ? _25 : false;
        this.closeFullscreenWithEscape = (_27 = (_26 = options.fullscreenOptions) === null || _26 === void 0 ? void 0 : _26.closeWithEscape) !== null && _27 !== void 0 ? _27 : true;
        this.fullscreenRestoreScroll = (_29 = (_28 = options.fullscreenOptions) === null || _28 === void 0 ? void 0 : _28.restoreScroll) !== null && _29 !== void 0 ? _29 : true;
        this.beforeSwitchFullscreen = (_31 = (_30 = options.fullscreenOptions) === null || _30 === void 0 ? void 0 : _30.beforeSwitch) !== null && _31 !== void 0 ? _31 : (() => { });
        this.onSwitchFullscreen = (_33 = (_32 = options.fullscreenOptions) === null || _32 === void 0 ? void 0 : _32.onSwitch) !== null && _33 !== void 0 ? _33 : (() => { });
        __classPrivateFieldSet(this, _Wilson_fullscreenUseButton, (_35 = (_34 = options.fullscreenOptions) === null || _34 === void 0 ? void 0 : _34.useFullscreenButton) !== null && _35 !== void 0 ? _35 : false, "f");
        if ((_36 = options.fullscreenOptions) === null || _36 === void 0 ? void 0 : _36.useFullscreenButton) {
            __classPrivateFieldSet(this, _Wilson_fullscreenEnterFullscreenButtonIconPath, (_37 = options.fullscreenOptions) === null || _37 === void 0 ? void 0 : _37.enterFullscreenButtonIconPath, "f");
            __classPrivateFieldSet(this, _Wilson_fullscreenExitFullscreenButtonIconPath, (_38 = options.fullscreenOptions) === null || _38 === void 0 ? void 0 : _38.exitFullscreenButtonIconPath, "f");
        }
        // Initialize the container structure.
        __classPrivateFieldSet(this, _Wilson_appletContainer, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_appletContainer, "f").classList.add("WILSON_applet-container");
        __classPrivateFieldGet(this, _Wilson_appletContainer, "f").classList.add("WILSON_center-content");
        this.canvas.parentElement && this.canvas.parentElement.insertBefore(__classPrivateFieldGet(this, _Wilson_appletContainer, "f"), this.canvas);
        __classPrivateFieldSet(this, _Wilson_canvasContainer, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_canvasContainer, "f").classList.add("WILSON_canvas-container");
        __classPrivateFieldGet(this, _Wilson_appletContainer, "f").appendChild(__classPrivateFieldGet(this, _Wilson_canvasContainer, "f"));
        __classPrivateFieldGet(this, _Wilson_canvasContainer, "f").appendChild(this.canvas);
        __classPrivateFieldSet(this, _Wilson_draggablesContainer, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").classList.add("WILSON_draggables-container");
        __classPrivateFieldGet(this, _Wilson_appletContainer, "f").appendChild(__classPrivateFieldGet(this, _Wilson_draggablesContainer, "f"));
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesContainerSize).call(this);
        this.buttonContainer = document.createElement("div");
        this.buttonContainer.classList.add("WILSON_button-container");
        __classPrivateFieldGet(this, _Wilson_canvasContainer, "f").appendChild(this.buttonContainer);
        __classPrivateFieldSet(this, _Wilson_fullscreenContainer, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").classList.add("WILSON_fullscreen-container");
        __classPrivateFieldGet(this, _Wilson_appletContainer, "f").parentElement && __classPrivateFieldGet(this, _Wilson_appletContainer, "f").parentElement.insertBefore(__classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f"), __classPrivateFieldGet(this, _Wilson_appletContainer, "f"));
        __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").appendChild(__classPrivateFieldGet(this, _Wilson_appletContainer, "f"));
        __classPrivateFieldSet(this, _Wilson_fullscreenContainerLocation, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").parentElement &&
            __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").parentElement.insertBefore(__classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f"), __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f"));
        __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f").appendChild(__classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f"));
        if (!__classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f")) {
            __classPrivateFieldSet(this, _Wilson_metaThemeColorElement, document.createElement("meta"), "f");
            __classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f").setAttribute("name", "theme-color");
            document.head.appendChild(__classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f"));
        }
        for (const canvas of [this.canvas, __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f")]) {
            canvas.addEventListener("gesturestart", e => e.preventDefault());
            canvas.addEventListener("gesturechange", e => e.preventDefault());
            canvas.addEventListener("gestureend", e => e.preventDefault());
            canvas.addEventListener("click", e => e.preventDefault());
        }
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_initInteraction).call(this);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_initDraggables).call(this);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_initResetButton).call(this);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_initFullscreen).call(this);
        requestAnimationFrame(__classPrivateFieldGet(this, _Wilson_animationFrameLoop, "f"));
        window.addEventListener("resize", __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f"));
        document.documentElement.addEventListener("keydown", __classPrivateFieldGet(this, _Wilson_handleKeydownEvent, "f"));
        if ((_39 = options.draggableOptions) === null || _39 === void 0 ? void 0 : _39.draggables) {
            this.setDraggables(options.draggableOptions.draggables);
            for (const [id, data] of Object.entries(__classPrivateFieldGet(this, _Wilson_draggables, "f"))) {
                __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f")[id] = data.location;
            }
        }
        if (this.verbose) {
            console.log(`[Wilson] Initialized a ${__classPrivateFieldGet(this, _Wilson_canvasWidth, "f")}x${__classPrivateFieldGet(this, _Wilson_canvasHeight, "f")} canvas`
                + (this.canvas.id ? ` with ID ${this.canvas.id}` : ""));
        }
    }
    destroy() {
        if (this.currentlyFullscreen) {
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_exitFullscreen).call(this, false);
        }
        __classPrivateFieldSet(this, _Wilson_destroyed, true, "f");
        window.removeEventListener("resize", __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f"));
        document.documentElement.removeEventListener("keydown", __classPrivateFieldGet(this, _Wilson_handleKeydownEvent, "f"));
        document.documentElement.removeEventListener("mousemove", __classPrivateFieldGet(this, _Wilson_documentDraggableMousemoveListener, "f"));
        document.documentElement.removeEventListener("mouseup", __classPrivateFieldGet(this, _Wilson_documentDraggableMouseupListener, "f"));
        document.removeEventListener("gesturestart", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
        document.removeEventListener("gesturechange", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
        document.removeEventListener("gestureend", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
        if (__classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f")
            && __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f").parentElement) {
            __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f").parentElement.insertBefore(this.canvas, __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f"));
        }
        __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f").remove();
    }
    replaceCanvas() {
        const newCanvas = document.createElement("canvas");
        // Copy attributes
        newCanvas.width = this.canvas.width;
        newCanvas.height = this.canvas.height;
        newCanvas.id = this.canvas.id;
        newCanvas.className = this.canvas.className;
        // Copy inline styles
        newCanvas.style.cssText = this.canvas.style.cssText;
        // Copy data attributes
        for (const key of Object.keys(this.canvas.dataset)) {
            newCanvas.dataset[key] = this.canvas.dataset[key];
        }
        // Replace in DOM
        if (this.canvas.parentNode) {
            this.canvas.parentNode.replaceChild(newCanvas, this.canvas);
        }
        this.canvas = newCanvas;
        return newCanvas;
    }
    setCurrentStateAsDefault() {
        __classPrivateFieldSet(this, _Wilson_defaultWorldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultWorldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_defaultDraggableLocations, {}, "f");
        for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
            __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f")[id] = [...__classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location];
        }
    }
    resetWorldCoordinates(animate = this.animateReset) {
        const [width, height] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getDefaultWorldSize).call(this);
        if (!animate) {
            this.resizeWorld({
                width,
                height,
                centerX: __classPrivateFieldGet(this, _Wilson_defaultWorldCenterX, "f"),
                centerY: __classPrivateFieldGet(this, _Wilson_defaultWorldCenterY, "f"),
                showResetButton: false,
            });
            return;
        }
        const duration = 350;
        const startTime = performance.now();
        const oldWorldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        const oldWorldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        const oldWorldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        const oldWorldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-in-out quad
            const t = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            this.resizeWorld({
                width: (1 - t) * oldWorldWidth + t * width,
                height: (1 - t) * oldWorldHeight + t * height,
                centerX: (1 - t) * oldWorldCenterX + t * __classPrivateFieldGet(this, _Wilson_defaultWorldCenterX, "f"),
                centerY: (1 - t) * oldWorldCenterY + t * __classPrivateFieldGet(this, _Wilson_defaultWorldCenterY, "f"),
                showResetButton: false,
            });
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    }
    resetDraggables(animate = this.animateReset) {
        for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
            __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").grab({
                id,
                x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
                y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
            });
        }
        const oldDraggableLocations = {};
        for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
            oldDraggableLocations[id] = [...__classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location];
        }
        if (!animate) {
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setDraggables).call(this, __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f"), false);
            for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
                __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").drag({
                    id,
                    x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
                    y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
                    xDelta: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0] - oldDraggableLocations[id][0],
                    yDelta: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1] - oldDraggableLocations[id][1],
                });
            }
            for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
                __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").release({
                    id,
                    x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
                    y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
                });
            }
            return;
        }
        const duration = 350;
        const startTime = performance.now();
        const updatedDraggableLocations = {};
        let lastDraggableLocations = structuredClone(oldDraggableLocations);
        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-in-out quad
            const t = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
                updatedDraggableLocations[id] = [
                    (1 - t) * oldDraggableLocations[id][0] + t * __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f")[id][0],
                    (1 - t) * oldDraggableLocations[id][1] + t * __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f")[id][1]
                ];
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setDraggables).call(this, updatedDraggableLocations, false);
                __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").drag({
                    id,
                    x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
                    y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
                    xDelta: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0] - lastDraggableLocations[id][0],
                    yDelta: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1] - lastDraggableLocations[id][1],
                });
            }
            lastDraggableLocations = structuredClone(updatedDraggableLocations);
            if (progress < 1) {
                requestAnimationFrame(update);
            }
            else {
                for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
                    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").release({
                        id,
                        x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
                        y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
                    });
                }
            }
        };
        requestAnimationFrame(update);
    }
    reset() {
        this.resetWorldCoordinates();
        this.resetDraggables();
        this.onReset(this.animateReset);
        if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
            __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.opacity = "0";
            clearTimeout(__classPrivateFieldGet(this, _Wilson_resetButtonTimeoutId, "f"));
            __classPrivateFieldSet(this, _Wilson_resetButtonTimeoutId, window.setTimeout(() => {
                if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.display = "none";
                }
            }, 150), "f");
        }
    }
    resizeCanvas(dimensions) {
        if (!__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f")) {
            const computedStyle = getComputedStyle(this.canvas);
            __classPrivateFieldSet(this, _Wilson_canvasAspectRatio, parseFloat(computedStyle.width) / parseFloat(computedStyle.height), "f");
        }
        if (__classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_resizeCanvas).call(this, dimensions)) {
            __classPrivateFieldGet(this, _Wilson_onResizeCanvasCallback, "f").call(this);
        }
    }
    resizeWorld({ width, height, centerX, centerY, minWidth, maxWidth, minHeight, maxHeight, minX, maxX, minY, maxY, showResetButton = true, }) {
        const lastWorldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        const lastWorldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        const lastWorldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        const lastWorldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        const aspectRatio = (__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") && __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f"))
            ? window.innerWidth / window.innerHeight
            : __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
        if (width !== undefined && height !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldWidth, width, "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_worldHeight, height, "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
            const aspectRatioChange = aspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, width / Math.max(aspectRatioChange, 1), "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, height * Math.min(aspectRatioChange, 1), "f");
        }
        else if (width !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldWidth, width, "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_worldHeight, width / aspectRatio, "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, width, "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, width / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"), "f");
        }
        else if (height !== undefined) {
            __classPrivateFieldSet(this, _Wilson_worldHeight, height, "f");
            this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
            __classPrivateFieldSet(this, _Wilson_worldWidth, height * aspectRatio, "f");
            this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, height, "f");
            __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, height * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"), "f");
        }
        __classPrivateFieldSet(this, _Wilson_worldCenterX, centerX !== null && centerX !== void 0 ? centerX : __classPrivateFieldGet(this, _Wilson_worldCenterX, "f"), "f");
        this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        __classPrivateFieldSet(this, _Wilson_worldCenterY, centerY !== null && centerY !== void 0 ? centerY : __classPrivateFieldGet(this, _Wilson_worldCenterY, "f"), "f");
        this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        __classPrivateFieldSet(this, _Wilson_minWorldX, minX !== null && minX !== void 0 ? minX : __classPrivateFieldGet(this, _Wilson_minWorldX, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldX, maxX !== null && maxX !== void 0 ? maxX : __classPrivateFieldGet(this, _Wilson_maxWorldX, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_minWorldY, minY !== null && minY !== void 0 ? minY : __classPrivateFieldGet(this, _Wilson_minWorldY, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldY, maxY !== null && maxY !== void 0 ? maxY : __classPrivateFieldGet(this, _Wilson_maxWorldY, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldWidth, (minX !== undefined && maxX !== undefined)
            ? maxX - minX
            : maxWidth !== null && maxWidth !== void 0 ? maxWidth : __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_minWorldWidth, minWidth !== null && minWidth !== void 0 ? minWidth : __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_maxWorldHeight, (minY !== undefined && maxY !== undefined)
            ? maxY - minY
            : maxHeight !== null && maxHeight !== void 0 ? maxHeight : __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_minWorldHeight, minHeight !== null && minHeight !== void 0 ? minHeight : __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f"), "f");
        if (__classPrivateFieldGet(this, _Wilson_minWorldX, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldX, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldY, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldY, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f")
            || __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f")) {
            throw new Error("[Wilson] minWorldX and minWorldY must be less than maxWorldX and maxWorldY, repsectively");
        }
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesLocation).call(this);
        const differentFromLastWorldSize = __classPrivateFieldGet(this, _Wilson_worldWidth, "f") !== lastWorldWidth
            || __classPrivateFieldGet(this, _Wilson_worldHeight, "f") !== lastWorldHeight
            || __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") !== lastWorldCenterX
            || __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") !== lastWorldCenterY;
        if (showResetButton && differentFromLastWorldSize) {
            this.showResetButton();
        }
        if (this.useInteractionForPanAndZoom && differentFromLastWorldSize) {
            __classPrivateFieldGet(this, _Wilson_interactionOnPanAndZoom, "f").call(this);
        }
    }
    set animationFrameLoopPaused(value) {
        if (value === __classPrivateFieldGet(this, _Wilson_animationFrameLoopPaused, "f")) {
            return;
        }
        __classPrivateFieldSet(this, _Wilson_animationFrameLoopPaused, value, "f");
        __classPrivateFieldSet(this, _Wilson_lastPanAndZoomTimestamp, -1, "f");
        if (__classPrivateFieldGet(this, _Wilson_animationFrameLoopPaused, "f")) {
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_zeroVelocities).call(this);
        }
        else {
            requestAnimationFrame(__classPrivateFieldGet(this, _Wilson_animationFrameLoop, "f"));
        }
    }
    setDraggables(draggables) {
        let onlyNewDraggables = true;
        for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
            if (id in draggables) {
                onlyNewDraggables = false;
                break;
            }
        }
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setDraggables).call(this, draggables, !onlyNewDraggables);
    }
    removeDraggables(id) {
        const ids = Array.isArray(id) ? id : [id];
        for (const draggableId of ids) {
            __classPrivateFieldGet(this, _Wilson_draggables, "f")[draggableId].element.remove();
            delete __classPrivateFieldGet(this, _Wilson_draggables, "f")[draggableId];
            delete this.draggables[draggableId];
        }
    }
    showResetButton() {
        if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
            clearTimeout(__classPrivateFieldGet(this, _Wilson_resetButtonTimeoutId, "f"));
            __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.display = "block";
            requestAnimationFrame(() => {
                if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.opacity = "1";
                }
            });
        }
    }
    addFullscreenViewTransitionElement(entry) {
        this.additionalFullscreenViewTransitionElements.push(entry);
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_syncFullscreenHiddenElements).call(this);
    }
    async enterFullscreen() {
        await this.beforeSwitchFullscreen(true);
        const elements = [
            __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f"),
            __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f"),
            __classPrivateFieldGet(this, _Wilson_resetButton, "f"),
            this.canvas,
            ...(Object.values(__classPrivateFieldGet(this, _Wilson_draggables, "f")).map(entry => entry.element)),
            ...this.additionalFullscreenViewTransitionElements.map(entry => entry.element),
        ];
        for (const element of elements) {
            if (element) {
                element.style.removeProperty("view-transition-name");
            }
        }
        // @ts-ignore
        if (document.startViewTransition) {
            const styleElement = __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f") && this.animateFullscreen && !this.crossfadeFullscreen
                ? __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addEnterFullscreenFillScreenTransitionStyle).call(this)
                : null;
            const useTransitionNames = !this.reduceMotion
                && !this.crossfadeFullscreen
                && this.animateFullscreen;
            if (useTransitionNames) {
                if (__classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").style.setProperty("view-transition-name", `WILSON_fullscreen-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                if (__classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").style.setProperty("view-transition-name", `WILSON_fullscreen-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.setProperty("view-transition-name", `WILSON_reset-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                this.canvas.style.setProperty("view-transition-name", `WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                for (const [id, data] of Object.entries(__classPrivateFieldGet(this, _Wilson_draggables, "f"))) {
                    data.element.style.setProperty("view-transition-name", `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                for (let i = 0; i < this.additionalFullscreenViewTransitionElements.length; i++) {
                    const entry = this.additionalFullscreenViewTransitionElements[i];
                    if (entry) {
                        entry.element.style.setProperty("view-transition-name", `WILSON_transitioning-element-${i}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                    }
                }
            }
            // For non-fill-screen mode, suppress the default crossfade on
            // draggable pseudo-elements to prevent an opacity dip in Safari.
            // In fill-screen mode, the fill-screen stylesheet already includes
            // per-draggable keyframe animations that track the canvas transform.
            let draggableStyleElement = null;
            if (!styleElement) {
                const draggableIds = Object.keys(__classPrivateFieldGet(this, _Wilson_draggables, "f"));
                if (draggableIds.length > 0) {
                    const rules = draggableIds.map(id => {
                        const name = `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
                        return `::view-transition-old(${name}),\n::view-transition-new(${name}) { animation: none; }`;
                    }).join("\n");
                    draggableStyleElement = document.createElement("style");
                    draggableStyleElement.innerHTML = rules;
                    document.head.appendChild(draggableStyleElement);
                }
            }
            if (this.animateFullscreen) {
                const rectsBefore = useTransitionNames
                    ? __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_measureFullscreenTransitionElements).call(this)
                    : null;
                // Where the one-sided elements end up is only knowable once the new state
                // is laid out, so the style goes in from inside the callback -- still
                // before the browser captures the new snapshots.
                let hiddenElementStyleElement = null;
                // @ts-ignore
                const transition = document.startViewTransition(() => {
                    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_enterFullscreen).call(this);
                    if (rectsBefore) {
                        hiddenElementStyleElement = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addFullscreenHiddenElementTransitionStyle).call(this, rectsBefore, __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_measureFullscreenTransitionElements).call(this));
                    }
                });
                const removeStyleElements = () => {
                    styleElement === null || styleElement === void 0 ? void 0 : styleElement.remove();
                    draggableStyleElement === null || draggableStyleElement === void 0 ? void 0 : draggableStyleElement.remove();
                    hiddenElementStyleElement === null || hiddenElementStyleElement === void 0 ? void 0 : hiddenElementStyleElement.remove();
                };
                if (transition.finished !== undefined) {
                    await transition.finished;
                    removeStyleElements();
                }
                else {
                    setTimeout(removeStyleElements, 1000);
                }
            }
            else {
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_enterFullscreen).call(this);
                draggableStyleElement === null || draggableStyleElement === void 0 ? void 0 : draggableStyleElement.remove();
            }
        }
        else {
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_enterFullscreen).call(this);
        }
    }
    async exitFullscreen() {
        await this.beforeSwitchFullscreen(false);
        const elements = [
            __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f"),
            __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f"),
            __classPrivateFieldGet(this, _Wilson_resetButton, "f"),
            this.canvas,
            ...(Object.values(__classPrivateFieldGet(this, _Wilson_draggables, "f")).map(entry => entry.element)),
            ...this.additionalFullscreenViewTransitionElements.map(entry => entry.element),
        ];
        for (const element of elements) {
            if (element) {
                element.style.removeProperty("view-transition-name");
            }
        }
        // @ts-ignore
        if (document.startViewTransition) {
            const styleElement = __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f") && this.animateFullscreen && !this.crossfadeFullscreen
                ? __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addExitFullscreenFillScreenTransitionStyle).call(this)
                : null;
            const useTransitionNames = !this.reduceMotion
                && !this.crossfadeFullscreen
                && this.animateFullscreen
                && (!__classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")
                    || (window.innerWidth == __classPrivateFieldGet(this, _Wilson_fullscreenInitialWindowInnerWidth, "f")
                        && window.innerHeight == __classPrivateFieldGet(this, _Wilson_fullscreenInitialWindowInnerHeight, "f")));
            if (useTransitionNames) {
                if (__classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").style.setProperty("view-transition-name", `WILSON_fullscreen-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                if (__classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").style.setProperty("view-transition-name", `WILSON_fullscreen-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                if (__classPrivateFieldGet(this, _Wilson_resetButton, "f")) {
                    __classPrivateFieldGet(this, _Wilson_resetButton, "f").style.setProperty("view-transition-name", `WILSON_reset-button-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                this.canvas.style.setProperty("view-transition-name", `WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                for (const [id, data] of Object.entries(__classPrivateFieldGet(this, _Wilson_draggables, "f"))) {
                    data.element.style.setProperty("view-transition-name", `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                }
                for (let i = 0; i < this.additionalFullscreenViewTransitionElements.length; i++) {
                    const entry = this.additionalFullscreenViewTransitionElements[i];
                    if (entry) {
                        entry.element.style.setProperty("view-transition-name", `WILSON_transitioning-element-${i}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`);
                    }
                }
            }
            // For non-fill-screen mode, suppress the default crossfade on
            // draggable pseudo-elements to prevent an opacity dip in Safari.
            // In fill-screen mode, the fill-screen stylesheet already includes
            // per-draggable keyframe animations that track the canvas transform.
            let draggableStyleElement = null;
            if (!styleElement) {
                const draggableIds = Object.keys(__classPrivateFieldGet(this, _Wilson_draggables, "f"));
                if (draggableIds.length > 0) {
                    const rules = draggableIds.map(id => {
                        const name = `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
                        return `::view-transition-old(${name}),\n::view-transition-new(${name}) { animation: none; }`;
                    }).join("\n");
                    draggableStyleElement = document.createElement("style");
                    draggableStyleElement.innerHTML = rules;
                    document.head.appendChild(draggableStyleElement);
                }
            }
            if (this.animateFullscreen) {
                const rectsBefore = useTransitionNames
                    ? __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_measureFullscreenTransitionElements).call(this)
                    : null;
                // Where the one-sided elements come from is only knowable once the new
                // state is laid out, so the style goes in from inside the callback --
                // still before the browser captures the new snapshots.
                let hiddenElementStyleElement = null;
                // Being in its own hidden layer for the whole transition keeps this from
                // ever covering the page, and it's gone by the time the transition ends.
                let browserBarTintElement = null;
                let browserBarTintStyleElement = null;
                // @ts-ignore
                const transition = document.startViewTransition(() => {
                    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_exitFullscreen).call(this);
                    if (__classPrivateFieldGet(_a, _a, "f", _Wilson_isIos)) {
                        const browserBarTintName = `WILSON_browser-bar-tint-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
                        browserBarTintElement = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addBrowserBarTintElement).call(this);
                        browserBarTintElement.style.setProperty("view-transition-name", browserBarTintName);
                        browserBarTintStyleElement = document.createElement("style");
                        browserBarTintStyleElement.innerHTML = `::view-transition-group(${browserBarTintName}) { display: none; }`;
                        document.head.appendChild(browserBarTintStyleElement);
                    }
                    if (rectsBefore) {
                        hiddenElementStyleElement = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addFullscreenHiddenElementTransitionStyle).call(this, rectsBefore, __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_measureFullscreenTransitionElements).call(this));
                    }
                });
                const removeStyleElements = () => {
                    styleElement === null || styleElement === void 0 ? void 0 : styleElement.remove();
                    draggableStyleElement === null || draggableStyleElement === void 0 ? void 0 : draggableStyleElement.remove();
                    hiddenElementStyleElement === null || hiddenElementStyleElement === void 0 ? void 0 : hiddenElementStyleElement.remove();
                    browserBarTintElement === null || browserBarTintElement === void 0 ? void 0 : browserBarTintElement.remove();
                    browserBarTintStyleElement === null || browserBarTintStyleElement === void 0 ? void 0 : browserBarTintStyleElement.remove();
                };
                if (transition.finished !== undefined) {
                    await transition.finished;
                    removeStyleElements();
                }
                else {
                    setTimeout(removeStyleElements, 1000);
                }
            }
            else {
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_exitFullscreen).call(this);
                __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_refreshBrowserBarTint).call(this);
                draggableStyleElement === null || draggableStyleElement === void 0 ? void 0 : draggableStyleElement.remove();
            }
        }
        else {
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_exitFullscreen).call(this);
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_refreshBrowserBarTint).call(this);
        }
        for (const element of elements) {
            if (element) {
                element.style.removeProperty("view-transition-name");
            }
        }
    }
    // Enters fullscreen state for the canvas (resizes buffer, updates world
    // coordinates) without managing its own fullscreen container. Used when
    // an external system (e.g. desmos fullscreen) handles the container.
    enterManagedFullscreen() {
        __classPrivateFieldSet(this, _Wilson_externalFullscreenActive, true, "f");
        __classPrivateFieldSet(this, _Wilson_externalFullscreenOldFillScreen, __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_fullscreenFillScreen, true, "f");
        __classPrivateFieldSet(this, _Wilson_currentlyFullscreen, true, "f");
        this.currentlyFullscreen = true;
        __classPrivateFieldSet(this, _Wilson_canvasOldWidth, __classPrivateFieldGet(this, _Wilson_canvasWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_canvasOldWidthStyle, this.canvas.style.width, "f");
        __classPrivateFieldSet(this, _Wilson_canvasOldHeightStyle, this.canvas.style.height, "f");
        this.canvas.style.width = "100vw";
        this.canvas.style.height = "100%";
        const windowAspectRatio = window.innerWidth / window.innerHeight;
        const aspectRatioChange = windowAspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
        __classPrivateFieldSet(this, _Wilson_worldWidth, Math.max(__classPrivateFieldGet(this, _Wilson_worldWidth, "f") * aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldWidth, "f")), "f");
        this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        __classPrivateFieldSet(this, _Wilson_worldHeight, Math.max(__classPrivateFieldGet(this, _Wilson_worldHeight, "f") / aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldHeight, "f")), "f");
        this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
        __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f").call(this);
        this.onSwitchFullscreen(true);
    }
    exitManagedFullscreen() {
        __classPrivateFieldSet(this, _Wilson_externalFullscreenActive, false, "f");
        __classPrivateFieldSet(this, _Wilson_currentlyFullscreen, false, "f");
        this.currentlyFullscreen = false;
        __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f"), "f");
        this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f"), "f");
        this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
        __classPrivateFieldSet(this, _Wilson_fullscreenFillScreen, __classPrivateFieldGet(this, _Wilson_externalFullscreenOldFillScreen, "f"), "f");
        if (__classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_resizeCanvas).call(this, { width: __classPrivateFieldGet(this, _Wilson_canvasOldWidth, "f") })) {
            __classPrivateFieldGet(this, _Wilson_onResizeCanvasCallback, "f").call(this);
        }
        this.canvas.style.width = __classPrivateFieldGet(this, _Wilson_canvasOldWidthStyle, "f");
        this.canvas.style.height = __classPrivateFieldGet(this, _Wilson_canvasOldHeightStyle, "f");
        __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f").call(this);
        this.onSwitchFullscreen(false);
    }
    interpolateCanvasToWorld([row, col]) {
        return [
            (col / __classPrivateFieldGet(this, _Wilson_canvasWidth, "f") - .5) * __classPrivateFieldGet(this, _Wilson_worldWidth, "f")
                + __classPrivateFieldGet(this, _Wilson_worldCenterX, "f"),
            (.5 - row / __classPrivateFieldGet(this, _Wilson_canvasHeight, "f")) * __classPrivateFieldGet(this, _Wilson_worldHeight, "f")
                + __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")
        ];
    }
    interpolateWorldToCanvas([x, y]) {
        return [
            Math.floor((.5 - (y - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_worldHeight, "f"))
                * __classPrivateFieldGet(this, _Wilson_canvasHeight, "f")),
            Math.floor(((x - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_worldWidth, "f") + .5)
                * __classPrivateFieldGet(this, _Wilson_canvasWidth, "f"))
        ];
    }
    // A blob URL pins the whole blob in memory until it's revoked or the page goes away, and a
    // high-res png runs to tens of megabytes, so leaving them behind is not cheap.
    //
    // The revoke can't happen inline: click() only queues the download, and the browser reads
    // the URL afterwards, so pulling it out from under that cancels the download. Waiting a
    // task would technically be enough, but the ordering between that task and the download's
    // isn't guaranteed, and Safari in particular has wanted more room. A few seconds is
    // invisible to the user and still returns the memory promptly instead of at unload.
    downloadBlob(blob, filename) {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = filename;
        link.href = url;
        link.click();
        link.remove();
        setTimeout(() => window.URL.revokeObjectURL(url), DOWNLOAD_URL_LIFETIME);
    }
}
_a = Wilson, _Wilson_destroyed = new WeakMap(), _Wilson_canvasWidth = new WeakMap(), _Wilson_canvasHeight = new WeakMap(), _Wilson_lastCanvasWidth = new WeakMap(), _Wilson_lastCanvasHeight = new WeakMap(), _Wilson_canvasAspectRatio = new WeakMap(), _Wilson_worldWidth = new WeakMap(), _Wilson_worldHeight = new WeakMap(), _Wilson_worldCenterX = new WeakMap(), _Wilson_worldCenterY = new WeakMap(), _Wilson_nonFullscreenWorldWidth = new WeakMap(), _Wilson_nonFullscreenWorldHeight = new WeakMap(), _Wilson_minWorldWidth = new WeakMap(), _Wilson_maxWorldWidth = new WeakMap(), _Wilson_minWorldHeight = new WeakMap(), _Wilson_maxWorldHeight = new WeakMap(), _Wilson_minWorldX = new WeakMap(), _Wilson_maxWorldX = new WeakMap(), _Wilson_minWorldY = new WeakMap(), _Wilson_maxWorldY = new WeakMap(), _Wilson_onResizeCanvasCallback = new WeakMap(), _Wilson_useP3ColorSpace = new WeakMap(), _Wilson_needDraggablesContainerSizeUpdate = new WeakMap(), _Wilson_interactionCallbacks = new WeakMap(), _Wilson_needPanAndZoomUpdate = new WeakMap(), _Wilson_interactionOnPanAndZoom = new WeakMap(), _Wilson_lastInteractionTimes = new WeakMap(), _Wilson_lastInteractionTypes = new WeakMap(), _Wilson_numPreviousVelocities = new WeakMap(), _Wilson_lastVelocityFactors = new WeakMap(), _Wilson_lastPanVelocityX = new WeakMap(), _Wilson_lastPanVelocityY = new WeakMap(), _Wilson_lastZoomVelocity = new WeakMap(), _Wilson_lastPanVelocitiesX = new WeakMap(), _Wilson_lastPanVelocitiesY = new WeakMap(), _Wilson_lastZoomVelocities = new WeakMap(), _Wilson_panVelocityX = new WeakMap(), _Wilson_panVelocityY = new WeakMap(), _Wilson_zoomVelocity = new WeakMap(), _Wilson_panFriction = new WeakMap(), _Wilson_zoomFriction = new WeakMap(), _Wilson_panVelocityThreshold = new WeakMap(), _Wilson_zoomVelocityThreshold = new WeakMap(), _Wilson_draggablesRadius = new WeakMap(), _Wilson_draggablesStatic = new WeakMap(), _Wilson_draggableCallbacks = new WeakMap(), _Wilson_draggablesContainerWidth = new WeakMap(), _Wilson_draggablesContainerHeight = new WeakMap(), _Wilson_draggablesContainerRestrictedWidth = new WeakMap(), _Wilson_draggablesContainerRestrictedHeight = new WeakMap(), _Wilson_currentlyFullscreen = new WeakMap(), _Wilson_fullscreenOldScroll = new WeakMap(), _Wilson_fullscreenOldHtmlBackground = new WeakMap(), _Wilson_fullscreenCanvasRect = new WeakMap(), _Wilson_fullscreenInitialWindowInnerWidth = new WeakMap(), _Wilson_fullscreenInitialWindowInnerHeight = new WeakMap(), _Wilson_fullscreenFillScreen = new WeakMap(), _Wilson_externalFullscreenOldFillScreen = new WeakMap(), _Wilson_externalFullscreenActive = new WeakMap(), _Wilson_fullscreenUseButton = new WeakMap(), _Wilson_fullscreenEnterFullscreenButton = new WeakMap(), _Wilson_fullscreenExitFullscreenButton = new WeakMap(), _Wilson_fullscreenEnterFullscreenButtonIconPath = new WeakMap(), _Wilson_fullscreenExitFullscreenButtonIconPath = new WeakMap(), _Wilson_oldHtmlCssText = new WeakMap(), _Wilson_draggables = new WeakMap(), _Wilson_draggableDefaultId = new WeakMap(), _Wilson_currentMouseDraggableId = new WeakMap(), _Wilson_useResetButton = new WeakMap(), _Wilson_resetButton = new WeakMap(), _Wilson_resetButtonTimeoutId = new WeakMap(), _Wilson_resetButtonIconPath = new WeakMap(), _Wilson_defaultWorldCenterX = new WeakMap(), _Wilson_defaultWorldCenterY = new WeakMap(), _Wilson_defaultWorldWidth = new WeakMap(), _Wilson_defaultWorldHeight = new WeakMap(), _Wilson_defaultDraggableLocations = new WeakMap(), _Wilson_appletContainer = new WeakMap(), _Wilson_canvasContainer = new WeakMap(), _Wilson_draggablesContainer = new WeakMap(), _Wilson_fullscreenContainer = new WeakMap(), _Wilson_fullscreenContainerLocation = new WeakMap(), _Wilson_metaThemeColorElement = new WeakMap(), _Wilson_oldMetaThemeColor = new WeakMap(), _Wilson_salt = new WeakMap(), _Wilson_onResizeWindow = new WeakMap(), _Wilson_handleKeydownEvent = new WeakMap(), _Wilson_currentlyDragging = new WeakMap(), _Wilson_currentlyPinching = new WeakMap(), _Wilson_currentlyWheeling = new WeakMap(), _Wilson_currentlyWheelingTimeoutId = new WeakMap(), _Wilson_ignoreTouchendCooldown = new WeakMap(), _Wilson_atMaxWorldSize = new WeakMap(), _Wilson_atMinWorldSize = new WeakMap(), _Wilson_lastInteractionRow = new WeakMap(), _Wilson_lastInteractionCol = new WeakMap(), _Wilson_lastInteractionRow2 = new WeakMap(), _Wilson_lastInteractionCol2 = new WeakMap(), _Wilson_zoomFixedPoint = new WeakMap(), _Wilson_animationFrameLoopPaused = new WeakMap(), _Wilson_lastPanAndZoomTimestamp = new WeakMap(), _Wilson_animationFrameLoop = new WeakMap(), _Wilson_documentDraggableMousemoveListener = new WeakMap(), _Wilson_documentDraggableMouseupListener = new WeakMap(), _Wilson_preventGestures = new WeakMap(), _Wilson_canvasOldWidth = new WeakMap(), _Wilson_canvasOldWidthStyle = new WeakMap(), _Wilson_canvasOldHeightStyle = new WeakMap(), _Wilson_instances = new WeakSet(), _Wilson_getDefaultWorldSize = function _Wilson_getDefaultWorldSize() {
    if (__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") && __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")) {
        const windowAspectRatio = window.innerWidth / window.innerHeight;
        const aspectRatioChange = windowAspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
        return [
            Math.max(__classPrivateFieldGet(this, _Wilson_defaultWorldWidth, "f") * aspectRatioChange, __classPrivateFieldGet(this, _Wilson_defaultWorldWidth, "f")),
            Math.max(__classPrivateFieldGet(this, _Wilson_defaultWorldHeight, "f") / aspectRatioChange, __classPrivateFieldGet(this, _Wilson_defaultWorldHeight, "f")),
        ];
    }
    return [
        __classPrivateFieldGet(this, _Wilson_defaultWorldWidth, "f"),
        __classPrivateFieldGet(this, _Wilson_defaultWorldHeight, "f"),
    ];
}, _Wilson_resizeCanvas = function _Wilson_resizeCanvas(dimensions) {
    const aspectRatio = (__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") && __classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f"))
        ? window.innerWidth / window.innerHeight
        : __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
    if (dimensions.width !== undefined) {
        __classPrivateFieldSet(this, _Wilson_canvasWidth, Math.round(dimensions.width), "f");
        this.canvasWidth = __classPrivateFieldGet(this, _Wilson_canvasWidth, "f");
        __classPrivateFieldSet(this, _Wilson_canvasHeight, Math.round(dimensions.width / aspectRatio), "f");
        this.canvasHeight = __classPrivateFieldGet(this, _Wilson_canvasHeight, "f");
    }
    else {
        __classPrivateFieldSet(this, _Wilson_canvasWidth, Math.round(dimensions.height * aspectRatio), "f");
        this.canvasWidth = __classPrivateFieldGet(this, _Wilson_canvasWidth, "f");
        __classPrivateFieldSet(this, _Wilson_canvasHeight, Math.round(dimensions.height), "f");
        this.canvasHeight = __classPrivateFieldGet(this, _Wilson_canvasHeight, "f");
    }
    if (__classPrivateFieldGet(this, _Wilson_lastCanvasWidth, "f") !== __classPrivateFieldGet(this, _Wilson_canvasWidth, "f")
        || __classPrivateFieldGet(this, _Wilson_lastCanvasHeight, "f") !== __classPrivateFieldGet(this, _Wilson_canvasHeight, "f")) {
        this.canvas.setAttribute("width", __classPrivateFieldGet(this, _Wilson_canvasWidth, "f").toString());
        this.canvas.setAttribute("height", __classPrivateFieldGet(this, _Wilson_canvasHeight, "f").toString());
        this.resizeCanvasGPU();
        __classPrivateFieldSet(this, _Wilson_lastCanvasWidth, __classPrivateFieldGet(this, _Wilson_canvasWidth, "f"), "f");
        __classPrivateFieldSet(this, _Wilson_lastCanvasHeight, __classPrivateFieldGet(this, _Wilson_canvasHeight, "f"), "f");
        return true;
    }
    return false;
}, _Wilson_zeroVelocities = function _Wilson_zeroVelocities() {
    __classPrivateFieldSet(this, _Wilson_panVelocityX, 0, "f");
    __classPrivateFieldSet(this, _Wilson_panVelocityY, 0, "f");
    __classPrivateFieldSet(this, _Wilson_zoomVelocity, 0, "f");
    __classPrivateFieldSet(this, _Wilson_lastPanVelocityX, 0, "f");
    __classPrivateFieldSet(this, _Wilson_lastPanVelocityY, 0, "f");
    __classPrivateFieldSet(this, _Wilson_lastZoomVelocity, 0, "f");
    __classPrivateFieldSet(this, _Wilson_lastVelocityFactors, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(1), "f");
    __classPrivateFieldSet(this, _Wilson_lastPanVelocitiesX, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
    __classPrivateFieldSet(this, _Wilson_lastPanVelocitiesY, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
    __classPrivateFieldSet(this, _Wilson_lastZoomVelocities, Array(__classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")).fill(0), "f");
}, _Wilson_setLastZoomVelocity = function _Wilson_setLastZoomVelocity(lastZoomVelocity) {
    if (Math.abs(lastZoomVelocity) > Math.abs(__classPrivateFieldGet(this, _Wilson_lastZoomVelocity, "f"))) {
        __classPrivateFieldSet(this, _Wilson_lastZoomVelocity, lastZoomVelocity, "f");
    }
}, _Wilson_setLastPanVelocity = function _Wilson_setLastPanVelocity(lastPanVelocityX, lastPanVelocityY) {
    if (Math.abs(lastPanVelocityX) > Math.abs(__classPrivateFieldGet(this, _Wilson_lastPanVelocityX, "f"))) {
        __classPrivateFieldSet(this, _Wilson_lastPanVelocityX, lastPanVelocityX, "f");
    }
    if (Math.abs(lastPanVelocityY) > Math.abs(__classPrivateFieldGet(this, _Wilson_lastPanVelocityY, "f"))) {
        __classPrivateFieldSet(this, _Wilson_lastPanVelocityY, lastPanVelocityY, "f");
    }
}, _Wilson_setZoomVelocity = function _Wilson_setZoomVelocity() {
    if (this.disallowZooming) {
        return;
    }
    __classPrivateFieldSet(this, _Wilson_zoomVelocity, 0, "f");
    for (let i = 0; i < __classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f"); i++) {
        __classPrivateFieldSet(this, _Wilson_zoomVelocity, __classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") + Math.sign(__classPrivateFieldGet(this, _Wilson_lastZoomVelocities, "f")[i])
            * __classPrivateFieldGet(this, _Wilson_lastZoomVelocities, "f")[i] ** 2, "f");
    }
    __classPrivateFieldSet(this, _Wilson_zoomVelocity, Math.sign(__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f"))
        * Math.sqrt(Math.abs(__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f")) / __classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f")), "f");
    if (Math.abs(__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f")) < __classPrivateFieldGet(this, _Wilson_zoomVelocityThreshold, "f")) {
        __classPrivateFieldSet(this, _Wilson_zoomVelocity, 0, "f");
    }
}, _Wilson_setPanVelocity = function _Wilson_setPanVelocity() {
    __classPrivateFieldSet(this, _Wilson_panVelocityX, 0, "f");
    __classPrivateFieldSet(this, _Wilson_panVelocityY, 0, "f");
    for (let i = 0; i < __classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f"); i++) {
        __classPrivateFieldSet(this, _Wilson_panVelocityX, __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") + __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesX, "f")[i]
            * __classPrivateFieldGet(this, _Wilson_lastVelocityFactors, "f")[i], "f");
        __classPrivateFieldSet(this, _Wilson_panVelocityY, __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") + __classPrivateFieldGet(this, _Wilson_lastPanVelocitiesY, "f")[i]
            * __classPrivateFieldGet(this, _Wilson_lastVelocityFactors, "f")[i], "f");
    }
    __classPrivateFieldSet(this, _Wilson_panVelocityX, __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") / __classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f"), "f");
    __classPrivateFieldSet(this, _Wilson_panVelocityY, __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") / __classPrivateFieldGet(this, _Wilson_numPreviousVelocities, "f"), "f");
    const totalPanVelocitySquared = __classPrivateFieldGet(this, _Wilson_panVelocityX, "f") * __classPrivateFieldGet(this, _Wilson_panVelocityX, "f")
        + __classPrivateFieldGet(this, _Wilson_panVelocityY, "f") * __classPrivateFieldGet(this, _Wilson_panVelocityY, "f");
    const threshold = __classPrivateFieldGet(this, _Wilson_panVelocityThreshold, "f")
        * Math.min(__classPrivateFieldGet(this, _Wilson_worldWidth, "f"), __classPrivateFieldGet(this, _Wilson_worldHeight, "f"));
    if (totalPanVelocitySquared < threshold * threshold) {
        __classPrivateFieldSet(this, _Wilson_panVelocityX, 0, "f");
        __classPrivateFieldSet(this, _Wilson_panVelocityY, 0, "f");
    }
}, _Wilson_clampWorldCoordinates = function _Wilson_clampWorldCoordinates(dt = 1) {
    __classPrivateFieldSet(this, _Wilson_atMaxWorldSize, false, "f");
    __classPrivateFieldSet(this, _Wilson_atMinWorldSize, false, "f");
    const applyFactor = (factor) => {
        if (this.usePanAndZoomRubberbanding) {
            if (__classPrivateFieldGet(this, _Wilson_currentlyPinching, "f")) {
                return;
            }
            // Frame-rate independent zoom snap-back using exponential decay.
            // The rate is calibrated so that at 60fps (dt = 1/60), the per-frame
            // correction matches the old behavior with the same softness value.
            // At dt = 1 (default for non-animation calls), this gives full correction.
            const wheelFactor = __classPrivateFieldGet(this, _Wilson_currentlyWheeling, "f") ? 1.5 : 1;
            const zoomSnapRate = -60 * Math.log(1 - 1 / (this.rubberbandingZoomSoftness * wheelFactor));
            const zoomExponent = 1 - Math.exp(-zoomSnapRate * dt);
            factor = Math.pow(factor, zoomExponent);
            if (Math.abs(factor - 1) > __classPrivateFieldGet(this, _Wilson_zoomVelocityThreshold, "f")) {
                __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
            }
        }
        __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_worldHeight, "f") * factor, "f");
        this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_worldWidth, "f") * factor, "f");
        this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f") * factor, "f");
        __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f") * factor, "f");
    };
    let factor1 = 1;
    let factor2 = 1;
    if (__classPrivateFieldGet(this, _Wilson_worldWidth, "f") < __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f")) {
        factor1 = __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f") / __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    }
    else if (__classPrivateFieldGet(this, _Wilson_worldWidth, "f") > __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f")) {
        factor1 = __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f") / __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    }
    if (__classPrivateFieldGet(this, _Wilson_worldHeight, "f") < __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f")) {
        factor2 = __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f") / __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    }
    else if (__classPrivateFieldGet(this, _Wilson_worldHeight, "f") > __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f")) {
        factor2 = __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f") / __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    }
    const maxFactor = Math.max(factor1, factor2);
    const minFactor = Math.min(factor1, factor2);
    if (this.clampWorldCoordinatesMode === "both") {
        if (minFactor < 1) {
            applyFactor(minFactor);
            __classPrivateFieldSet(this, _Wilson_atMaxWorldSize, true, "f");
        }
        else if (maxFactor > 1) {
            applyFactor(maxFactor);
            __classPrivateFieldSet(this, _Wilson_atMinWorldSize, true, "f");
        }
    }
    else {
        if (maxFactor < 1) {
            applyFactor(maxFactor);
            __classPrivateFieldSet(this, _Wilson_atMaxWorldSize, true, "f");
        }
        else if (minFactor > 1) {
            applyFactor(minFactor);
            __classPrivateFieldSet(this, _Wilson_atMinWorldSize, true, "f");
        }
    }
    if ((this.usePanAndZoomRubberbanding && !__classPrivateFieldGet(this, _Wilson_currentlyDragging, "f"))
        || !this.usePanAndZoomRubberbanding) {
        const xIncrease = Math.max(__classPrivateFieldGet(this, _Wilson_minWorldX, "f") + __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / 2 - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f"), 0);
        const xDecrease = Math.max(__classPrivateFieldGet(this, _Wilson_worldCenterX, "f") - (__classPrivateFieldGet(this, _Wilson_maxWorldX, "f") - __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / 2), 0);
        const yIncrease = Math.max(__classPrivateFieldGet(this, _Wilson_minWorldY, "f") + __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / 2 - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f"), 0);
        const yDecrease = Math.max(__classPrivateFieldGet(this, _Wilson_worldCenterY, "f") - (__classPrivateFieldGet(this, _Wilson_maxWorldY, "f") - __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / 2), 0);
        let xAdjust = (xIncrease !== 0 && xDecrease !== 0 || __classPrivateFieldGet(this, _Wilson_worldWidth, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f"))
            ? (__classPrivateFieldGet(this, _Wilson_maxWorldX, "f") + __classPrivateFieldGet(this, _Wilson_minWorldX, "f")) / 2 - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")
            : xIncrease - xDecrease;
        let yAdjust = (yIncrease !== 0 && yDecrease !== 0 || __classPrivateFieldGet(this, _Wilson_worldHeight, "f") >= __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f"))
            ? (__classPrivateFieldGet(this, _Wilson_maxWorldY, "f") + __classPrivateFieldGet(this, _Wilson_minWorldY, "f")) / 2 - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")
            : yIncrease - yDecrease;
        if (this.usePanAndZoomRubberbanding) {
            // Frame-rate independent pan snap-back using exponential decay.
            // The rate is calibrated so that at 60fps (dt = 1/60), the per-frame
            // correction matches the old behavior with the same softness value.
            // At dt = 1 (default for non-animation calls), correction ≈ 1.0.
            const panSnapRate = -60 * Math.log(1 - 1 / this.rubberbandingPanSoftness);
            const panCorrection = 1 - Math.exp(-panSnapRate * dt);
            xAdjust *= panCorrection;
            yAdjust *= panCorrection;
        }
        xAdjust = isNaN(xAdjust) ? 0 : xAdjust;
        yAdjust = isNaN(yAdjust) ? 0 : yAdjust;
        __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") + xAdjust, "f");
        this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") + yAdjust, "f");
        this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        const threshold = __classPrivateFieldGet(this, _Wilson_panVelocityThreshold, "f")
            * Math.min(__classPrivateFieldGet(this, _Wilson_worldWidth, "f"), __classPrivateFieldGet(this, _Wilson_worldHeight, "f"));
        if (this.usePanAndZoomRubberbanding
            && xAdjust ** 2 + yAdjust ** 2 > threshold * threshold) {
            __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
        }
    }
}, _Wilson_getPanOverscroll = function _Wilson_getPanOverscroll() {
    const rightBound = __classPrivateFieldGet(this, _Wilson_maxWorldX, "f") - __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / 2;
    const leftBound = __classPrivateFieldGet(this, _Wilson_minWorldX, "f") + __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / 2;
    const xSatisfiable = rightBound >= leftBound;
    let overX = 0;
    if (xSatisfiable) {
        if (__classPrivateFieldGet(this, _Wilson_worldCenterX, "f") > rightBound) {
            overX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") - rightBound;
        }
        else if (__classPrivateFieldGet(this, _Wilson_worldCenterX, "f") < leftBound) {
            overX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") - leftBound;
        }
    }
    const topBound = __classPrivateFieldGet(this, _Wilson_maxWorldY, "f") - __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / 2;
    const bottomBound = __classPrivateFieldGet(this, _Wilson_minWorldY, "f") + __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / 2;
    const ySatisfiable = topBound >= bottomBound;
    let overY = 0;
    if (ySatisfiable) {
        if (__classPrivateFieldGet(this, _Wilson_worldCenterY, "f") > topBound) {
            overY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") - topBound;
        }
        else if (__classPrivateFieldGet(this, _Wilson_worldCenterY, "f") < bottomBound) {
            overY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") - bottomBound;
        }
    }
    return { overX, overY, xSatisfiable, ySatisfiable };
}, _Wilson_getZoomOverscroll = function _Wilson_getZoomOverscroll() {
    const tooLargeWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f") > __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f");
    const tooLargeHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f") > __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f");
    const tooSmallWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f") < __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f");
    const tooSmallHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f") < __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f");
    let overWidthRatio = 0;
    if (tooLargeWidth) {
        overWidthRatio = __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / __classPrivateFieldGet(this, _Wilson_maxWorldWidth, "f") - 1;
    }
    else if (tooSmallWidth) {
        overWidthRatio = 1 - __classPrivateFieldGet(this, _Wilson_worldWidth, "f") / __classPrivateFieldGet(this, _Wilson_minWorldWidth, "f");
    }
    let overHeightRatio = 0;
    if (tooLargeHeight) {
        overHeightRatio = __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / __classPrivateFieldGet(this, _Wilson_maxWorldHeight, "f") - 1;
    }
    else if (tooSmallHeight) {
        overHeightRatio = 1 - __classPrivateFieldGet(this, _Wilson_worldHeight, "f") / __classPrivateFieldGet(this, _Wilson_minWorldHeight, "f");
    }
    return {
        overWidthRatio,
        overHeightRatio,
        tooLargeWidth,
        tooLargeHeight,
        tooSmallWidth,
        tooSmallHeight,
    };
}, _Wilson_onMousedown = function _Wilson_onMousedown(e) {
    if (e.target instanceof HTMLElement && e.target.classList.contains("WILSON_draggable")) {
        return;
    }
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, true, "f");
    if (this.useInteractionForPanAndZoom) {
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_zeroVelocities).call(this);
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
    if (Date.now() - __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").grab <= 33
        && __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab === "touch") {
        return;
    }
    __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").grab = Date.now();
    __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab = "mouse";
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mousedown({ x, y, event: e });
}, _Wilson_onMouseup = function _Wilson_onMouseup(e) {
    if (e.target instanceof HTMLElement && e.target.classList.contains("WILSON_draggable")) {
        return;
    }
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    if (this.useInteractionForPanAndZoom && __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f")) {
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setPanVelocity).call(this);
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
    if (Date.now() - __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").release <= 33
        && __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab === "touch") {
        return;
    }
    __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").release = Date.now();
    __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").release = "mouse";
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mouseup({ x, y, event: e });
}, _Wilson_onMouseenter = function _Wilson_onMouseenter(e) {
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mouseenter({ x, y, event: e });
}, _Wilson_onMouseleave = function _Wilson_onMouseleave(e) {
    if (e.target instanceof HTMLElement && e.target.classList.contains("WILSON_draggable")) {
        return;
    }
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    if (this.useInteractionForPanAndZoom && __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f")) {
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setPanVelocity).call(this);
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mouseleave({ x, y, event: e });
}, _Wilson_onMousemove = function _Wilson_onMousemove(e) {
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    const [lastX, lastY] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
        __classPrivateFieldGet(this, _Wilson_lastInteractionRow, "f"),
        __classPrivateFieldGet(this, _Wilson_lastInteractionCol, "f")
    ]);
    const callback = __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f")
        ? __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mousedrag
        : __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").mousemove;
    if (this.useInteractionForPanAndZoom && __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f")) {
        let deltaX = -(x - lastX);
        let deltaY = -(y - lastY);
        // Apply rubber band resistance when dragging past bounds.
        // Uses a reciprocal curve: at zero overscroll, full tracking (1:1);
        // at half the viewport past bounds, tracking is halved.
        // Only resists when pushing FURTHER past bounds, not when dragging back.
        if (this.usePanAndZoomRubberbanding) {
            const { overX, overY, xSatisfiable, ySatisfiable } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getPanOverscroll).call(this);
            if (xSatisfiable && overX !== 0) {
                const pushingFurther = (overX > 0 && deltaX > 0)
                    || (overX < 0 && deltaX < 0);
                if (pushingFurther) {
                    deltaX *= 1 / (1 + Math.abs(overX)
                        / (__classPrivateFieldGet(this, _Wilson_worldWidth, "f") * 0.5));
                }
            }
            if (ySatisfiable && overY !== 0) {
                const pushingFurther = (overY > 0 && deltaY > 0)
                    || (overY < 0 && deltaY < 0);
                if (pushingFurther) {
                    deltaY *= 1 / (1 + Math.abs(overY)
                        / (__classPrivateFieldGet(this, _Wilson_worldHeight, "f") * 0.5));
                }
            }
        }
        __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") + deltaX, "f");
        this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") + deltaY, "f");
        this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setLastPanVelocity).call(this, deltaX, deltaY);
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }
    callback({ x, y, xDelta: x - lastX, yDelta: y - lastY, event: e });
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
}, _Wilson_updateFromPinching = function _Wilson_updateFromPinching({ touch1, touch2, lastTouch1, lastTouch2 }) {
    if (this.disallowZooming) {
        return;
    }
    __classPrivateFieldSet(this, _Wilson_zoomFixedPoint, [
        (touch1[0] + touch2[0]) / 2,
        (touch1[1] + touch2[1]) / 2
    ], "f");
    const distance = Math.sqrt((touch1[0] - touch2[0]) ** 2
        + (touch1[1] - touch2[1]) ** 2);
    const lastDistance = Math.sqrt((lastTouch1[0] - lastTouch2[0]) ** 2
        + (lastTouch1[1] - lastTouch2[1]) ** 2);
    const centerProportion = [
        (__classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[0] - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_worldWidth, "f"),
        (__classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[1] - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_worldHeight, "f")
    ];
    let scale = lastDistance / distance;
    // Apply zoom resistance during pinch when past bounds.
    if (this.usePanAndZoomRubberbanding && scale !== 1) {
        const { overWidthRatio, overHeightRatio, tooLargeWidth, tooLargeHeight, tooSmallWidth, tooSmallHeight } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getZoomOverscroll).call(this);
        const overZoomRatio = Math.max(overWidthRatio, overHeightRatio);
        const zoomingPastMax = (scale > 1)
            && (tooLargeWidth || tooLargeHeight);
        const zoomingPastMin = (scale < 1)
            && (tooSmallWidth || tooSmallHeight);
        if ((zoomingPastMax || zoomingPastMin) && overZoomRatio > 0) {
            const resistance = 1 / (1 + overZoomRatio * 3);
            scale = 1 + (scale - 1) * resistance;
        }
    }
    __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_worldWidth, "f") * scale, "f");
    this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_worldHeight, "f") * scale, "f");
    this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f") * scale, "f");
    __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f") * scale, "f");
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setLastZoomVelocity).call(this, (scale - 1) * 200);
    const newFixedPointX = centerProportion[0] * __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    const newFixedPointY = centerProportion[1] * __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    const newWorldCenterX = __classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[0] - newFixedPointX;
    const newWorldCenterY = __classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[1] - newFixedPointY;
    __classPrivateFieldSet(this, _Wilson_worldCenterX, newWorldCenterX, "f");
    this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
    __classPrivateFieldSet(this, _Wilson_worldCenterY, newWorldCenterY, "f");
    this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
}, _Wilson_onTouchstart = function _Wilson_onTouchstart(e) {
    if (e.target instanceof HTMLElement && e.target.classList.contains("WILSON_draggable")) {
        return;
    }
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, true, "f");
    if (this.useInteractionForPanAndZoom) {
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_zeroVelocities).call(this);
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.touches[0].clientY, e.touches[0].clientX]);
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.touches[0].clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.touches[0].clientX, "f");
    if (e.touches.length > 1) {
        __classPrivateFieldSet(this, _Wilson_currentlyPinching, true, "f");
        __classPrivateFieldSet(this, _Wilson_lastInteractionRow2, e.touches[1].clientY, "f");
        __classPrivateFieldSet(this, _Wilson_lastInteractionCol2, e.touches[1].clientX, "f");
    }
    if (Date.now() - __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").grab <= 33
        && __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab === "mouse") {
        return;
    }
    __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").grab = Date.now();
    __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab = "touch";
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").touchstart({ x, y, event: e });
}, _Wilson_onTouchend = function _Wilson_onTouchend(e) {
    if (e.target instanceof HTMLElement && e.target.classList.contains("WILSON_draggable")) {
        return;
    }
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    if (__classPrivateFieldGet(this, _Wilson_ignoreTouchendCooldown, "f") !== 0) {
        if (e.touches.length === 0) {
            __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
        }
        return;
    }
    if (this.useInteractionForPanAndZoom && __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f") && __classPrivateFieldGet(this, _Wilson_ignoreTouchendCooldown, "f") === 0) {
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setPanVelocity).call(this);
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }
    if (e.touches.length === 0) {
        __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
    }
    const [x, y] = e.touches.length === 0
        ? __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
            __classPrivateFieldGet(this, _Wilson_lastInteractionRow, "f"),
            __classPrivateFieldGet(this, _Wilson_lastInteractionCol, "f")
        ])
        : __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
            e.touches[0].clientY,
            e.touches[0].clientX
        ]);
    if (e.touches.length !== 0) {
        __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.touches[0].clientY, "f");
        __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.touches[0].clientX, "f");
    }
    if (e.touches.length > 1) {
        __classPrivateFieldSet(this, _Wilson_lastInteractionRow2, e.touches[1].clientY, "f");
        __classPrivateFieldSet(this, _Wilson_lastInteractionCol2, e.touches[1].clientX, "f");
    }
    else {
        if (__classPrivateFieldGet(this, _Wilson_currentlyPinching, "f")) {
            __classPrivateFieldSet(this, _Wilson_ignoreTouchendCooldown, 350, "f");
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setZoomVelocity).call(this);
            __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
        }
        __classPrivateFieldSet(this, _Wilson_currentlyPinching, false, "f");
    }
    if (Date.now() - __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").release <= 33
        && __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").grab === "mouse") {
        return;
    }
    __classPrivateFieldGet(this, _Wilson_lastInteractionTimes, "f").release = Date.now();
    __classPrivateFieldGet(this, _Wilson_lastInteractionTypes, "f").release = "touch";
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").touchend({ x, y, event: e });
}, _Wilson_onTouchmove = function _Wilson_onTouchmove(e) {
    if (this.useInteractionForPanAndZoom) {
        e.preventDefault();
    }
    if (__classPrivateFieldGet(this, _Wilson_ignoreTouchendCooldown, "f") !== 0) {
        return;
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
        e.touches[0].clientY,
        e.touches[0].clientX
    ]);
    const [lastX, lastY] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
        __classPrivateFieldGet(this, _Wilson_lastInteractionRow, "f"),
        __classPrivateFieldGet(this, _Wilson_lastInteractionCol, "f")
    ]);
    if (this.useInteractionForPanAndZoom && __classPrivateFieldGet(this, _Wilson_currentlyDragging, "f")) {
        if (e.touches.length > 1) {
            const touch2 = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
                e.touches[1].clientY,
                e.touches[1].clientX
            ]);
            const lastTouch2 = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [
                __classPrivateFieldGet(this, _Wilson_lastInteractionRow2, "f"),
                __classPrivateFieldGet(this, _Wilson_lastInteractionCol2, "f")
            ]);
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateFromPinching).call(this, {
                touch1: [x, y],
                touch2,
                lastTouch1: [lastX, lastY],
                lastTouch2,
            });
            const xDelta = (x + touch2[0]) / 2 - (lastX + lastTouch2[0]) / 2;
            const yDelta = (y + touch2[1]) / 2 - (lastY + lastTouch2[1]) / 2;
            __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") - xDelta, "f");
            this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
            __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") - yDelta, "f");
            this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setLastPanVelocity).call(this, -xDelta, -yDelta);
            __classPrivateFieldSet(this, _Wilson_lastInteractionRow2, e.touches[1].clientY, "f"),
                __classPrivateFieldSet(this, _Wilson_lastInteractionCol2, e.touches[1].clientX, "f");
        }
        else {
            let deltaX = -(x - lastX);
            let deltaY = -(y - lastY);
            // Apply rubber band resistance when dragging past bounds.
            if (this.usePanAndZoomRubberbanding) {
                const { overX, overY, xSatisfiable, ySatisfiable } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getPanOverscroll).call(this);
                if (xSatisfiable && overX !== 0) {
                    const pushingFurther = (overX > 0 && deltaX > 0)
                        || (overX < 0 && deltaX < 0);
                    if (pushingFurther) {
                        deltaX *= 1 / (1 + Math.abs(overX)
                            / (__classPrivateFieldGet(this, _Wilson_worldWidth, "f") * 0.5));
                    }
                }
                if (ySatisfiable && overY !== 0) {
                    const pushingFurther = (overY > 0 && deltaY > 0)
                        || (overY < 0 && deltaY < 0);
                    if (pushingFurther) {
                        deltaY *= 1 / (1 + Math.abs(overY)
                            / (__classPrivateFieldGet(this, _Wilson_worldHeight, "f") * 0.5));
                    }
                }
            }
            __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_worldCenterX, "f") + deltaX, "f");
            this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
            __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_worldCenterY, "f") + deltaY, "f");
            this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_setLastPanVelocity).call(this, deltaX, deltaY);
        }
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").touchmove({
        x,
        y,
        xDelta: x - lastX,
        yDelta: y - lastY,
        event: e
    });
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.touches[0].clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.touches[0].clientX, "f");
}, _Wilson_zoomCanvas = function _Wilson_zoomCanvas(scale) {
    if (this.disallowZooming) {
        return;
    }
    if (!this.usePanAndZoomRubberbanding && (scale > 1 && __classPrivateFieldGet(this, _Wilson_atMaxWorldSize, "f")
        || scale < 1 && __classPrivateFieldGet(this, _Wilson_atMinWorldSize, "f"))) {
        return;
    }
    // Apply zoom resistance when past bounds and rubberbanding is active.
    // Uses a reciprocal curve on the over-zoom ratio so that zooming further
    // past bounds requires increasingly more effort.
    if (this.usePanAndZoomRubberbanding && scale !== 1) {
        const { overWidthRatio, overHeightRatio, tooLargeWidth, tooLargeHeight, tooSmallWidth, tooSmallHeight } = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_getZoomOverscroll).call(this);
        const overZoomRatio = Math.max(overWidthRatio, overHeightRatio);
        // scale > 1 means world gets larger (zooming out)
        // scale < 1 means world gets smaller (zooming in)
        const zoomingPastMax = (scale > 1)
            && (tooLargeWidth || tooLargeHeight);
        const zoomingPastMin = (scale < 1)
            && (tooSmallWidth || tooSmallHeight);
        if ((zoomingPastMax || zoomingPastMin) && overZoomRatio > 0) {
            const resistance = 1 / (1 + overZoomRatio * 3);
            scale = 1 + (scale - 1) * resistance;
        }
    }
    const centerProportion = [
        (__classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[0] - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_worldWidth, "f"),
        (__classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[1] - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_worldHeight, "f")
    ];
    __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_worldWidth, "f") * scale, "f");
    this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_worldHeight, "f") * scale, "f");
    this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f") * scale, "f");
    __classPrivateFieldSet(this, _Wilson_nonFullscreenWorldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f") * scale, "f");
    const newFixedPointX = centerProportion[0] * __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
    const newFixedPointY = centerProportion[1] * __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
    __classPrivateFieldSet(this, _Wilson_worldCenterX, __classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[0] - newFixedPointX, "f");
    this.worldCenterX = __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
    __classPrivateFieldSet(this, _Wilson_worldCenterY, __classPrivateFieldGet(this, _Wilson_zoomFixedPoint, "f")[1] - newFixedPointY, "f");
    this.worldCenterY = __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
    __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
}, _Wilson_onWheel = function _Wilson_onWheel(e) {
    if (this.useInteractionForPanAndZoom && !this.disallowZooming) {
        e.preventDefault();
    }
    const [x, y] = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_interpolatePageToWorld).call(this, [e.clientY, e.clientX]);
    if (this.useInteractionForPanAndZoom) {
        __classPrivateFieldSet(this, _Wilson_zoomFixedPoint, [x, y], "f");
        if (Math.abs(e.deltaY) < 40
            || __classPrivateFieldGet(this, _Wilson_currentlyWheeling, "f") && Math.abs(e.deltaY) < 90) {
            const sigmoided = 60 * (2 / (1 + Math.pow(1.035, -e.deltaY)) - 1);
            const scale = 1 + sigmoided * 0.005;
            __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_zoomCanvas).call(this, scale);
        }
        else {
            __classPrivateFieldSet(this, _Wilson_zoomVelocity, Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_zoomVelocity, "f") + Math.sign(e.deltaY) * 15, -30), 30), "f");
        }
    }
    __classPrivateFieldSet(this, _Wilson_currentlyWheeling, true, "f");
    if (__classPrivateFieldGet(this, _Wilson_currentlyWheelingTimeoutId, "f") !== -1) {
        clearTimeout(__classPrivateFieldGet(this, _Wilson_currentlyWheelingTimeoutId, "f"));
    }
    __classPrivateFieldSet(this, _Wilson_currentlyWheelingTimeoutId, setTimeout(() => {
        __classPrivateFieldSet(this, _Wilson_currentlyWheeling, false, "f");
        __classPrivateFieldSet(this, _Wilson_currentlyWheelingTimeoutId, -1, "f");
        __classPrivateFieldSet(this, _Wilson_needPanAndZoomUpdate, true, "f");
    }, 50), "f");
    __classPrivateFieldGet(this, _Wilson_interactionCallbacks, "f").wheel({
        x,
        y,
        scrollDelta: e.deltaY,
        event: e
    });
    __classPrivateFieldSet(this, _Wilson_lastInteractionRow, e.clientY, "f");
    __classPrivateFieldSet(this, _Wilson_lastInteractionCol, e.clientX, "f");
}, _Wilson_initInteraction = function _Wilson_initInteraction() {
    for (const canvas of [this.canvas, __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f")]) {
        canvas.addEventListener("mousedown", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onMousedown).call(this, e));
        canvas.addEventListener("mouseup", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onMouseup).call(this, e));
        canvas.addEventListener("mousemove", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onMousemove).call(this, e));
        canvas.addEventListener("touchstart", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onTouchstart).call(this, e));
        canvas.addEventListener("touchend", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onTouchend).call(this, e));
        canvas.addEventListener("touchmove", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onTouchmove).call(this, e));
        canvas.addEventListener("wheel", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onWheel).call(this, e));
        canvas.addEventListener("mouseenter", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onMouseenter).call(this, e));
        canvas.addEventListener("mouseleave", (e) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_onMouseleave).call(this, e));
    }
}, _Wilson_initDraggables = function _Wilson_initDraggables() {
    document.documentElement.addEventListener("mousemove", __classPrivateFieldGet(this, _Wilson_documentDraggableMousemoveListener, "f"));
    document.documentElement.addEventListener("mouseup", __classPrivateFieldGet(this, _Wilson_documentDraggableMouseupListener, "f"));
}, _Wilson_setDraggables = function _Wilson_setDraggables(draggables, showResetButton) {
    var _c;
    for (const [id, location] of Object.entries(draggables)) {
        const [x, y] = location;
        //First convert to page coordinates.
        const uncappedRow = __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f") * (1 - ((y - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_worldHeight, "f") + .5)) + __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f");
        const uncappedCol = __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f") * ((x - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_worldWidth, "f") + .5)
            + __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f");
        const row = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), uncappedRow), __classPrivateFieldGet(this, _Wilson_draggablesContainerHeight, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        const col = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), uncappedCol), __classPrivateFieldGet(this, _Wilson_draggablesContainerWidth, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        __classPrivateFieldSet(this, _Wilson_draggableDefaultId, (_c = __classPrivateFieldGet(this, _Wilson_draggableDefaultId, "f"), _c++, _c), "f");
        if (!__classPrivateFieldGet(this, _Wilson_draggables, "f")[id]) {
            const element = document.createElement("div");
            element.classList.add("WILSON_draggable");
            element.id = `WILSON_draggable-${id}`;
            element.style.transform = `translate(${col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px, ${row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px)`;
            element.addEventListener("mousedown", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnMousedown).call(this, e, id));
            element.addEventListener("mouseup", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnMouseup).call(this, e, id));
            element.addEventListener("mousemove", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnMousemove).call(this, e, id));
            element.addEventListener("touchstart", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnTouchstart).call(this, e, id));
            element.addEventListener("touchend", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnTouchend).call(this, e, id));
            element.addEventListener("touchmove", e => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_draggableOnTouchmove).call(this, e, id));
            __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").appendChild(element);
            __classPrivateFieldGet(this, _Wilson_draggables, "f")[id] = {
                element,
                location: [x, y],
                currentlyDragging: false,
            };
            this.draggables[id] = {
                element,
                location: [x, y],
                currentlyDragging: false,
            };
            __classPrivateFieldGet(this, _Wilson_defaultDraggableLocations, "f")[id] = [x, y];
        }
        else {
            __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location = [x, y];
            this.draggables[id].location = [x, y];
            const element = __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].element;
            element.style.transform = `translate(${col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px, ${row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px)`;
            if (showResetButton) {
                this.showResetButton();
            }
        }
    }
}, _Wilson_draggableOnMousedown = function _Wilson_draggableOnMousedown(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    __classPrivateFieldSet(this, _Wilson_currentMouseDraggableId, id, "f");
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging = true;
    this.draggables[id].currentlyDragging = true;
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").grab({
        id,
        x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
}, _Wilson_draggableOnMouseup = function _Wilson_draggableOnMouseup(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    __classPrivateFieldSet(this, _Wilson_currentMouseDraggableId, undefined, "f");
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging = false;
    this.draggables[id].currentlyDragging = false;
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").release({
        id,
        x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
}, _Wilson_draggableOnMousemove = function _Wilson_draggableOnMousemove(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    if (!__classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging) {
        return;
    }
    const rect = __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").getBoundingClientRect();
    const row = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), e.clientY - rect.top), __classPrivateFieldGet(this, _Wilson_draggablesContainerHeight, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
    const col = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), e.clientX - rect.left), __classPrivateFieldGet(this, _Wilson_draggablesContainerWidth, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].element.style.transform = `translate(${col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px, ${row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px)`;
    const x = ((col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f") - __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f") / 2)
        / __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f")) * __classPrivateFieldGet(this, _Wilson_worldWidth, "f") + __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
    const y = (-(row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f") - __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f") / 2)
        / __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f")) * __classPrivateFieldGet(this, _Wilson_worldHeight, "f") + __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").drag({
        id,
        x,
        y,
        xDelta: x - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        yDelta: y - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location = [x, y];
    this.draggables[id].location = [x, y];
    this.showResetButton();
}, _Wilson_draggableOnTouchstart = function _Wilson_draggableOnTouchstart(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging = true;
    this.draggables[id].currentlyDragging = true;
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").grab({
        id,
        x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
}, _Wilson_draggableOnTouchend = function _Wilson_draggableOnTouchend(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging = false;
    this.draggables[id].currentlyDragging = false;
    __classPrivateFieldSet(this, _Wilson_currentlyDragging, false, "f");
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").release({
        id,
        x: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        y: __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
}, _Wilson_draggableOnTouchmove = function _Wilson_draggableOnTouchmove(e, id) {
    if (__classPrivateFieldGet(this, _Wilson_draggablesStatic, "f")) {
        return;
    }
    e.preventDefault();
    if (!__classPrivateFieldGet(this, _Wilson_draggables, "f")[id].currentlyDragging) {
        return;
    }
    const rect = __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").getBoundingClientRect();
    const worldCoordinates = Array.from(e.touches).map(touch => {
        const row = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), touch.clientY - rect.top), __classPrivateFieldGet(this, _Wilson_draggablesContainerHeight, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        const col = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), touch.clientX - rect.left), __classPrivateFieldGet(this, _Wilson_draggablesContainerWidth, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        const x = ((col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f") - __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f") / 2)
            / __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f")) * __classPrivateFieldGet(this, _Wilson_worldWidth, "f") + __classPrivateFieldGet(this, _Wilson_worldCenterX, "f");
        const y = (-(row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f") - __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f") / 2)
            / __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f")) * __classPrivateFieldGet(this, _Wilson_worldHeight, "f") + __classPrivateFieldGet(this, _Wilson_worldCenterY, "f");
        return [x, y, row, col];
    });
    const distancesFromDraggableCenter = worldCoordinates.map(coordinate => {
        return (coordinate[0] - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0]) ** 2
            + (coordinate[1] - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1]) ** 2;
    });
    let minIndex = 0;
    let minDistance = distancesFromDraggableCenter[0];
    for (let i = 1; i < distancesFromDraggableCenter.length; i++) {
        if (distancesFromDraggableCenter[i] < minDistance) {
            minIndex = i;
            minDistance = distancesFromDraggableCenter[i];
        }
    }
    const [x, y, row, col] = worldCoordinates[minIndex];
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].element.style.transform = `translate(${col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px, ${row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px)`;
    __classPrivateFieldGet(this, _Wilson_draggableCallbacks, "f").drag({
        id,
        x,
        y,
        xDelta: x - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0],
        yDelta: y - __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1],
        event: e,
    });
    __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location = [x, y];
    this.draggables[id].location = [x, y];
    this.showResetButton();
}, _Wilson_updateDraggablesContainerSize = function _Wilson_updateDraggablesContainerSize() {
    const computedStyle = getComputedStyle(this.canvas);
    const width = this.canvas.clientWidth
        - parseFloat(computedStyle.paddingLeft)
        - parseFloat(computedStyle.paddingRight);
    const height = this.canvas.clientHeight
        - parseFloat(computedStyle.paddingTop)
        - parseFloat(computedStyle.paddingBottom);
    __classPrivateFieldSet(this, _Wilson_draggablesContainerWidth, width + 2 * __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), "f");
    __classPrivateFieldSet(this, _Wilson_draggablesContainerHeight, height + 2 * __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), "f");
    __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").style.width = `${__classPrivateFieldGet(this, _Wilson_draggablesContainerWidth, "f")}px`;
    __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").style.height = `${__classPrivateFieldGet(this, _Wilson_draggablesContainerHeight, "f")}px`;
    __classPrivateFieldSet(this, _Wilson_draggablesContainerRestrictedWidth, width, "f");
    __classPrivateFieldSet(this, _Wilson_draggablesContainerRestrictedHeight, height, "f");
    __classPrivateFieldGet(this, _Wilson_draggablesContainer, "f").style.marginTop =
        (parseFloat(computedStyle.borderTopWidth)
            + parseFloat(computedStyle.paddingTop)
            - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")) + "px";
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesLocation).call(this);
}, _Wilson_updateDraggablesLocation = function _Wilson_updateDraggablesLocation() {
    for (const id in __classPrivateFieldGet(this, _Wilson_draggables, "f")) {
        const x = __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[0];
        const y = __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].location[1];
        const element = __classPrivateFieldGet(this, _Wilson_draggables, "f")[id].element;
        const uncappedRow = __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedHeight, "f") * (1 - ((y - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_worldHeight, "f") + .5)) + __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f");
        const uncappedCol = __classPrivateFieldGet(this, _Wilson_draggablesContainerRestrictedWidth, "f") * ((x - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_worldWidth, "f") + .5) + __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f");
        const row = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), uncappedRow), __classPrivateFieldGet(this, _Wilson_draggablesContainerHeight, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        const col = Math.min(Math.max(__classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"), uncappedCol), __classPrivateFieldGet(this, _Wilson_draggablesContainerWidth, "f") - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f"));
        element.style.transform = `translate(${col - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px, ${row - __classPrivateFieldGet(this, _Wilson_draggablesRadius, "f")}px)`;
    }
}, _Wilson_initFullscreen = function _Wilson_initFullscreen() {
    if (__classPrivateFieldGet(this, _Wilson_fullscreenUseButton, "f")) {
        __classPrivateFieldSet(this, _Wilson_fullscreenEnterFullscreenButton, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").classList.add("WILSON_enter-fullscreen-button");
        __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").classList.add("WILSON_button");
        this.buttonContainer.appendChild(__classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f"));
        const img = document.createElement("img");
        img.src = __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButtonIconPath, "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").appendChild(img);
        __classPrivateFieldGet(this, _Wilson_fullscreenEnterFullscreenButton, "f").addEventListener("click", () => {
            this.enterFullscreen();
        });
        __classPrivateFieldSet(this, _Wilson_fullscreenExitFullscreenButton, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").classList.add("WILSON_exit-fullscreen-button");
        __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").classList.add("WILSON_button");
        this.buttonContainer.appendChild(__classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f"));
        const img2 = document.createElement("img");
        img2.src = __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButtonIconPath, "f");
        __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").appendChild(img2);
        __classPrivateFieldGet(this, _Wilson_fullscreenExitFullscreenButton, "f").addEventListener("click", () => {
            this.exitFullscreen();
        });
    }
}, _Wilson_initResetButton = function _Wilson_initResetButton() {
    if (__classPrivateFieldGet(this, _Wilson_useResetButton, "f")) {
        __classPrivateFieldSet(this, _Wilson_resetButton, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _Wilson_resetButton, "f").classList.add("WILSON_reset-button");
        __classPrivateFieldGet(this, _Wilson_resetButton, "f").classList.add("WILSON_button");
        this.buttonContainer.appendChild(__classPrivateFieldGet(this, _Wilson_resetButton, "f"));
        const img = document.createElement("img");
        img.src = __classPrivateFieldGet(this, _Wilson_resetButtonIconPath, "f");
        __classPrivateFieldGet(this, _Wilson_resetButton, "f").appendChild(img);
        __classPrivateFieldGet(this, _Wilson_resetButton, "f").addEventListener("click", () => {
            this.reset();
        });
    }
}, _Wilson_enterFullscreen = function _Wilson_enterFullscreen() {
    __classPrivateFieldSet(this, _Wilson_currentlyFullscreen, true, "f");
    this.currentlyFullscreen = __classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f");
    __classPrivateFieldSet(this, _Wilson_fullscreenInitialWindowInnerWidth, window.innerWidth, "f");
    __classPrivateFieldSet(this, _Wilson_fullscreenInitialWindowInnerHeight, window.innerHeight, "f");
    __classPrivateFieldSet(this, _Wilson_fullscreenOldScroll, window.scrollY, "f");
    if (__classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f")) {
        __classPrivateFieldSet(this, _Wilson_oldMetaThemeColor, __classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f").getAttribute("content"), "f");
    }
    // Applets can put a second instance into fullscreen from the first one's onSwitch,
    // and that one would otherwise save the black background as the page's own.
    if (!__classPrivateFieldGet(_a, _a, "f", _Wilson_htmlBackgroundOwner)) {
        __classPrivateFieldSet(_a, _a, this, "f", _Wilson_htmlBackgroundOwner);
        __classPrivateFieldSet(this, _Wilson_fullscreenOldHtmlBackground, document.documentElement.style.background, "f");
    }
    __classPrivateFieldSet(this, _Wilson_canvasOldWidth, __classPrivateFieldGet(this, _Wilson_canvasWidth, "f"), "f");
    __classPrivateFieldSet(this, _Wilson_canvasOldWidthStyle, this.canvas.style.width, "f");
    __classPrivateFieldSet(this, _Wilson_canvasOldHeightStyle, this.canvas.style.height, "f");
    document.body.appendChild(__classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f"));
    this.canvas.classList.add("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_canvasContainer, "f").classList.add("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").classList.add("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_syncFullscreenHiddenElements).call(this);
    __classPrivateFieldSet(this, _Wilson_oldHtmlCssText, document.documentElement.style.cssText, "f");
    document.documentElement.style.userSelect = "none";
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("gesturestart", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    document.addEventListener("gesturechange", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    document.addEventListener("gestureend", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    if (__classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f")) {
        __classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f").setAttribute("content", "#000000");
    }
    if (__classPrivateFieldGet(_a, _a, "f", _Wilson_htmlBackgroundOwner) === this) {
        document.documentElement.style.background = "rgb(0, 0, 0)";
    }
    if (__classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")) {
        __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").classList.add("WILSON_fullscreen-fill-screen");
        this.canvas.style.width = "100vw";
        this.canvas.style.height = "100%";
        const windowAspectRatio = window.innerWidth / window.innerHeight;
        const aspectRatioChange = windowAspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
        __classPrivateFieldSet(this, _Wilson_worldWidth, Math.max(__classPrivateFieldGet(this, _Wilson_worldWidth, "f") * aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldWidth, "f")), "f");
        this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        __classPrivateFieldSet(this, _Wilson_worldHeight, Math.max(__classPrivateFieldGet(this, _Wilson_worldHeight, "f") / aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldHeight, "f")), "f");
        this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
    }
    else {
        this.canvas.style.width = `min(100vw, calc(100vh * ${__classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")}))`;
        this.canvas.style.height = `min(100vh, calc(100vw / ${__classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")}))`;
    }
    __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f").call(this);
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesContainerSize).call(this);
    this.onSwitchFullscreen(true);
    setTimeout(() => {
        __classPrivateFieldSet(this, _Wilson_fullscreenInitialWindowInnerWidth, window.innerWidth, "f");
        __classPrivateFieldSet(this, _Wilson_fullscreenInitialWindowInnerHeight, window.innerHeight, "f");
    }, 100);
}, _Wilson_addEnterFullscreenFillScreenTransitionStyle = function _Wilson_addEnterFullscreenFillScreenTransitionStyle() {
    const canvasRect = this.canvas.getBoundingClientRect();
    __classPrivateFieldSet(this, _Wilson_fullscreenCanvasRect, canvasRect, "f");
    // The old canvas snaps to being as large as possible, so we correct it.
    const windowAspectRatio = window.innerWidth / window.innerHeight;
    const scaleStart = windowAspectRatio >= __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")
        ? canvasRect.height / window.innerHeight
        : canvasRect.width / window.innerWidth;
    const scaleEnd = windowAspectRatio >= __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")
        ? window.innerHeight / (window.innerWidth / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"))
        : 1;
    const oldWidthEnd = Math.min(window.innerWidth, window.innerHeight * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"));
    const oldHeightEnd = Math.min(window.innerHeight, window.innerWidth / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"));
    const oldLeftEnd = (window.innerWidth - oldWidthEnd) / 2;
    const oldTopEnd = (window.innerHeight - oldHeightEnd) / 2;
    // Position the center of the new canvas over the old one.
    const newTopStart = canvasRect.top - (window.innerHeight * scaleStart - canvasRect.height) / 2;
    const newLeftStart = canvasRect.left - (window.innerWidth * scaleStart - canvasRect.width) / 2;
    // Compute per-draggable keyframes that track the canvas transform.
    const aspectRatioChange = windowAspectRatio / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f");
    const fullscreenWorldWidth = Math.max(__classPrivateFieldGet(this, _Wilson_worldWidth, "f") * aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldWidth, "f"));
    const fullscreenWorldHeight = Math.max(__classPrivateFieldGet(this, _Wilson_worldHeight, "f") / aspectRatioChange, __classPrivateFieldGet(this, _Wilson_worldHeight, "f"));
    let draggableRules = "";
    for (const [id, data] of Object.entries(__classPrivateFieldGet(this, _Wilson_draggables, "f"))) {
        const [wx, wy] = data.location;
        const dx = window.innerWidth
            * ((wx - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / fullscreenWorldWidth + 0.5);
        const dy = window.innerHeight
            * (1 - ((wy - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / fullscreenWorldHeight + 0.5));
        const A = newLeftStart + dx * (scaleStart - 1);
        const B = newTopStart + dy * (scaleStart - 1);
        const name = `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
        draggableRules += `
				@keyframes WILSON_draggable-${id}-enter-move-${__classPrivateFieldGet(this, _Wilson_salt, "f")}
				{
					from { transform: translate(${A}px, ${B}px); }
					to { transform: translate(0px, 0px); }
				}
				::view-transition-group(${name}) { animation: none; }
				::view-transition-old(${name}) { animation: none; opacity: 0; }
				::view-transition-new(${name}) {
					animation-name: WILSON_draggable-${id}-enter-move-${__classPrivateFieldGet(this, _Wilson_salt, "f")};
					animation-fill-mode: both;
				}
			`;
    }
    const temporaryStyle = /* css */ `
			@keyframes WILSON_move-out
			{
				from
				{
					transform: translate(${__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").left}px, ${__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").top}px) scale(${scaleStart * scaleEnd});
					transform-origin: top left;
					opacity: 1;
				}

				to
				{
					transform: translate(${oldLeftEnd}px, ${oldTopEnd}px) scale(${scaleEnd});
					transform-origin: top left;
					opacity: 0;
				}
			}

			@keyframes WILSON_move-in
			{
				from
				{
					transform: translate(${newLeftStart}px, ${newTopStart}px) scale(${scaleStart});
					transform-origin: top left;
					opacity: 0;
				}

				to
				{
					transform: translate(0px, 0px) scale(1);
					transform-origin: top left;
					opacity: 1;
				}
			}

			::view-transition-group(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation: none;
			}

			::view-transition-old(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation-name: WILSON_move-out;
				animation-fill-mode: both;
				mix-blend-mode: plus-lighter;
			}

			::view-transition-new(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation-name: WILSON_move-in;
				animation-fill-mode: both;
				mix-blend-mode: plus-lighter;
			}

			${draggableRules}
		`;
    const styleElement = document.createElement("style");
    styleElement.innerHTML = temporaryStyle;
    document.head.appendChild(styleElement);
    return styleElement;
}, _Wilson_syncFullscreenHiddenElements = function _Wilson_syncFullscreenHiddenElements() {
    for (const entry of this.additionalFullscreenViewTransitionElements) {
        entry.element.classList.toggle("WILSON_fullscreen-hidden", !!(__classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f") ? entry.hideInFullscreen : entry.hideOutOfFullscreen));
    }
}, _Wilson_fullscreenTransitionElementRect = function _Wilson_fullscreenTransitionElementRect(element) {
    const hidden = element.classList.contains("WILSON_fullscreen-hidden");
    if (hidden) {
        element.classList.remove("WILSON_fullscreen-hidden");
    }
    const rect = element.getBoundingClientRect();
    if (hidden) {
        element.classList.add("WILSON_fullscreen-hidden");
    }
    return { rect, hidden };
}, _Wilson_measureFullscreenTransitionElements = function _Wilson_measureFullscreenTransitionElements() {
    return this.additionalFullscreenViewTransitionElements.map(({ element }) => __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_fullscreenTransitionElementRect).call(this, element));
}, _Wilson_addFullscreenHiddenElementTransitionStyle = function _Wilson_addFullscreenHiddenElementTransitionStyle(before, after) {
    let rules = "";
    for (let i = 0; i < this.additionalFullscreenViewTransitionElements.length; i++) {
        const oldState = before[i];
        const newState = after[i];
        // Nothing to do when the element is on both sides (the default group
        // animation already moves it) or on neither (there's no snapshot at all).
        if (!oldState
            || !newState
            || oldState.hidden === newState.hidden
            || (!oldState.rect.width && !oldState.rect.height)
            || (!newState.rect.width && !newState.rect.height)) {
            continue;
        }
        const name = `WILSON_transitioning-element-${i}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
        const keyframesName = `WILSON_transitioning-element-${i}-fade-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
        const dx = newState.rect.left - oldState.rect.left;
        const dy = newState.rect.top - oldState.rect.top;
        /*
            The scaleX squeezes the snapshot down to nothing so that the element
            reads as collapsing out of the row rather than merely fading. Scaling
            about the default center origin lands the collapse on the midpoint of
            the slot the element would have filled, which is where its neighbors
            meet -- the translate is written first so it applies after the scale.

            Only ::view-transition-old exists when the element is leaving, and only
            ::view-transition-new when it's arriving.
        */
        rules += newState.hidden
            ? `
					@keyframes ${keyframesName}
					{
						from { transform: translate(0px, 0px) scaleX(1); opacity: 1; }
						to { transform: translate(${dx}px, ${dy}px) scaleX(0); opacity: 0; }
					}

					::view-transition-group(${name}) { animation: none; }

					::view-transition-old(${name})
					{
						animation-name: ${keyframesName};
						animation-fill-mode: both;
					}
				`
            : `
					@keyframes ${keyframesName}
					{
						from { transform: translate(${-dx}px, ${-dy}px) scaleX(0); opacity: 0; }
						to { transform: translate(0px, 0px) scaleX(1); opacity: 1; }
					}

					::view-transition-group(${name}) { animation: none; }

					::view-transition-new(${name})
					{
						animation-name: ${keyframesName};
						animation-fill-mode: both;
					}
				`;
    }
    if (!rules) {
        return null;
    }
    const styleElement = document.createElement("style");
    styleElement.innerHTML = rules;
    document.head.appendChild(styleElement);
    return styleElement;
}, _Wilson_exitFullscreen = function _Wilson_exitFullscreen(resetMetaThemeColor = true) {
    __classPrivateFieldSet(this, _Wilson_currentlyFullscreen, false, "f");
    this.currentlyFullscreen = __classPrivateFieldGet(this, _Wilson_currentlyFullscreen, "f");
    if (__classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")) {
        __classPrivateFieldSet(this, _Wilson_worldWidth, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f"), "f");
        this.worldWidth = __classPrivateFieldGet(this, _Wilson_worldWidth, "f");
        __classPrivateFieldSet(this, _Wilson_worldHeight, __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f"), "f");
        this.worldHeight = __classPrivateFieldGet(this, _Wilson_worldHeight, "f");
        __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_clampWorldCoordinates).call(this);
    }
    if (__classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f") && resetMetaThemeColor) {
        if (!__classPrivateFieldGet(this, _Wilson_oldMetaThemeColor, "f")) {
            __classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f").removeAttribute("content");
        }
        else if (__classPrivateFieldGet(this, _Wilson_oldMetaThemeColor, "f") !== "#000000") {
            __classPrivateFieldGet(this, _Wilson_metaThemeColorElement, "f").setAttribute("content", __classPrivateFieldGet(this, _Wilson_oldMetaThemeColor, "f"));
        }
    }
    if (__classPrivateFieldGet(_a, _a, "f", _Wilson_htmlBackgroundOwner) === this) {
        __classPrivateFieldSet(_a, _a, null, "f", _Wilson_htmlBackgroundOwner);
        if (__classPrivateFieldGet(this, _Wilson_fullscreenOldHtmlBackground, "f")) {
            document.documentElement.style.background = __classPrivateFieldGet(this, _Wilson_fullscreenOldHtmlBackground, "f");
        }
        else {
            document.documentElement.style.background = "";
        }
    }
    __classPrivateFieldGet(this, _Wilson_fullscreenContainerLocation, "f").appendChild(__classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f"));
    this.canvas.classList.remove("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_canvasContainer, "f").classList.remove("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").classList.remove("WILSON_fullscreen");
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_syncFullscreenHiddenElements).call(this);
    document.documentElement.style.cssText = __classPrivateFieldGet(this, _Wilson_oldHtmlCssText, "f");
    document.removeEventListener("gesturestart", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    document.removeEventListener("gesturechange", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    document.removeEventListener("gestureend", __classPrivateFieldGet(this, _Wilson_preventGestures, "f"));
    if (__classPrivateFieldGet(this, _Wilson_fullscreenFillScreen, "f")) {
        __classPrivateFieldGet(this, _Wilson_fullscreenContainer, "f").classList.remove("WILSON_fullscreen-fill-screen");
        if (__classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_resizeCanvas).call(this, { width: __classPrivateFieldGet(this, _Wilson_canvasOldWidth, "f") })) {
            __classPrivateFieldGet(this, _Wilson_onResizeCanvasCallback, "f").call(this);
        }
    }
    this.canvas.style.width = __classPrivateFieldGet(this, _Wilson_canvasOldWidthStyle, "f");
    this.canvas.style.height = __classPrivateFieldGet(this, _Wilson_canvasOldHeightStyle, "f");
    __classPrivateFieldGet(this, _Wilson_onResizeWindow, "f").call(this);
    __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_updateDraggablesContainerSize).call(this);
    this.onSwitchFullscreen(false);
    // When there are multiple Wilson instances on the same page,
    // one of them might incorrectly try to scroll back to 0.
    if (__classPrivateFieldGet(this, _Wilson_fullscreenOldScroll, "f") && this.fullscreenRestoreScroll) {
        window.scrollTo(0, __classPrivateFieldGet(this, _Wilson_fullscreenOldScroll, "f"));
        setTimeout(() => window.scrollTo(0, __classPrivateFieldGet(this, _Wilson_fullscreenOldScroll, "f")), 10);
    }
}, _Wilson_addExitFullscreenFillScreenTransitionStyle = function _Wilson_addExitFullscreenFillScreenTransitionStyle() {
    // This one starts aligned to the shrunk canvas, so we have to undo the transforms
    // in weird ways.
    const oldLeftStart = -__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").left;
    const oldTopStart = -__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").top;
    const windowAspectRatio = window.innerWidth / window.innerHeight;
    const scaleStart = __classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").width / window.innerWidth;
    const scaleEnd = windowAspectRatio >= __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f")
        ? window.innerHeight / (window.innerWidth / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"))
        : 1;
    const oldWidthEnd = window.innerWidth * scaleStart / scaleEnd;
    const oldHeightEnd = window.innerHeight * scaleStart / scaleEnd;
    const oldLeftEnd = (__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").width - oldWidthEnd) / 2;
    const oldTopEnd = (__classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").height - oldHeightEnd) / 2;
    const newWidthStart = Math.min(window.innerWidth, window.innerHeight * __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"));
    const newHeightStart = Math.min(window.innerHeight, window.innerWidth / __classPrivateFieldGet(this, _Wilson_canvasAspectRatio, "f"));
    const newLeftStart = (window.innerWidth - newWidthStart) / 2 - __classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").left;
    const newTopStart = (window.innerHeight - newHeightStart) / 2 - __classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").top;
    const S0 = scaleEnd / scaleStart;
    let draggableRules = "";
    for (const [id, data] of Object.entries(__classPrivateFieldGet(this, _Wilson_draggables, "f"))) {
        const [wx, wy] = data.location;
        const dx = __classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").width
            * ((wx - __classPrivateFieldGet(this, _Wilson_worldCenterX, "f")) / __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldWidth, "f") + 0.5);
        const dy = __classPrivateFieldGet(this, _Wilson_fullscreenCanvasRect, "f").height
            * (1 - ((wy - __classPrivateFieldGet(this, _Wilson_worldCenterY, "f")) / __classPrivateFieldGet(this, _Wilson_nonFullscreenWorldHeight, "f") + 0.5));
        const A = newLeftStart + dx * (S0 - 1);
        const B = newTopStart + dy * (S0 - 1);
        const name = `WILSON_draggable-${id}-${__classPrivateFieldGet(this, _Wilson_salt, "f")}`;
        draggableRules += `
				@keyframes WILSON_draggable-${id}-move-${__classPrivateFieldGet(this, _Wilson_salt, "f")}
				{
					from { transform: translate(${A}px, ${B}px); }
					to { transform: translate(0px, 0px); }
				}
				::view-transition-group(${name}) { animation: none; }
				::view-transition-old(${name}) { animation: none; opacity: 0; }
				::view-transition-new(${name}) {
					animation-name: WILSON_draggable-${id}-move-${__classPrivateFieldGet(this, _Wilson_salt, "f")};
					animation-fill-mode: both;
				}
			`;
    }
    const temporaryStyle = /* css */ `
			@keyframes WILSON_move-out-${__classPrivateFieldGet(this, _Wilson_salt, "f")}
			{
				from
				{
					transform: translate(${oldLeftStart}px, ${oldTopStart}px) scale(${1 / scaleStart});
					transform-origin: top left;
					opacity: 1;
				}

				to
				{
					transform: translate(${oldLeftEnd}px, ${oldTopEnd}px) scale(${1 / scaleEnd});
					transform-origin: top left;
					opacity: 0;
				}
			}

			@keyframes WILSON_move-in-${__classPrivateFieldGet(this, _Wilson_salt, "f")}
			{
				from
				{
					transform: translate(${newLeftStart}px, ${newTopStart}px) scale(${scaleEnd / scaleStart});
					transform-origin: top left;
					opacity: 0;
				}

				to
				{
					transform: translate(0px, 0px) scale(1);
					transform-origin: top left;
					opacity: 1;
				}
			}

			::view-transition-group(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation: none;
			}

			::view-transition-old(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation-name: WILSON_move-out-${__classPrivateFieldGet(this, _Wilson_salt, "f")};
				animation-fill-mode: both;
				mix-blend-mode: plus-lighter;
			}

			::view-transition-new(WILSON_canvas-${__classPrivateFieldGet(this, _Wilson_salt, "f")})
			{
				animation-name: WILSON_move-in-${__classPrivateFieldGet(this, _Wilson_salt, "f")};
				animation-fill-mode: both;
				mix-blend-mode: plus-lighter;
			}

			${draggableRules}
		`;
    const styleElement = document.createElement("style");
    styleElement.innerHTML = temporaryStyle;
    document.head.appendChild(styleElement);
    return styleElement;
}, _Wilson_addBrowserBarTintElement = function _Wilson_addBrowserBarTintElement() {
    const element = document.createElement("div");
    element.style.cssText = "position: fixed; top: 0; left: 0; width: 100vw; height: 100%; z-index: 1000; pointer-events: none; background-color: rgb(0, 0, 0); mix-blend-mode: lighten;";
    document.body.appendChild(element);
    return element;
}, _Wilson_refreshBrowserBarTint = function _Wilson_refreshBrowserBarTint() {
    if (!__classPrivateFieldGet(_a, _a, "f", _Wilson_isIos)) {
        return;
    }
    const element = __classPrivateFieldGet(this, _Wilson_instances, "m", _Wilson_addBrowserBarTintElement).call(this);
    requestAnimationFrame(() => requestAnimationFrame(() => element.remove()));
}, _Wilson_interpolatePageToWorld = function _Wilson_interpolatePageToWorld([row, col]) {
    const rect = this.canvas.getBoundingClientRect();
    const computedStyle = window.getComputedStyle(this.canvas);
    const extraTop = parseFloat(computedStyle.paddingTop)
        + parseFloat(computedStyle.borderTopWidth);
    const extraBottom = parseFloat(computedStyle.paddingBottom)
        + parseFloat(computedStyle.borderBottomWidth);
    const extraLeft = parseFloat(computedStyle.paddingLeft)
        + parseFloat(computedStyle.borderLeftWidth);
    const extraRight = parseFloat(computedStyle.paddingRight)
        + parseFloat(computedStyle.borderRightWidth);
    const canvasPageWidth = rect.width - extraLeft - extraRight;
    const canvasPageHeight = rect.height - extraTop - extraBottom;
    const canvasRow = (row - rect.top - extraTop) * (this.canvasHeight / canvasPageHeight);
    const canvasCol = (col - rect.left - extraLeft) * (this.canvasWidth / canvasPageWidth);
    return this.interpolateCanvasToWorld([canvasRow, canvasCol]);
};
_Wilson_htmlBackgroundOwner = { value: null };
_Wilson_isIos = { value: CSS.supports("-webkit-touch-callout", "none") };
const DOWNLOAD_URL_LIFETIME = 10000;
export class WilsonCPU extends Wilson {
    constructor(canvas, options) {
        var _c;
        super(canvas, options);
        // P3 is the space the applet draws in, not a property of the monitor it lands on, so
        // this doesn't ask the display what it can show: a canvas that's p3 everywhere keeps
        // wide-gamut fills wide on an sRGB screen (the browser converts for the display) and
        // keeps downloadFrame's png tagged the same way wherever it's downloaded. Matches
        // WilsonGL, whose drawing buffer is p3 whenever useP3ColorSpace is.
        const colorSpace = this.useP3ColorSpace ? "display-p3" : "srgb";
        const willReadFrequently = (_c = options.willReadFrequently) !== null && _c !== void 0 ? _c : false;
        const ctx = this.canvas.getContext("2d", {
            colorSpace,
            willReadFrequently,
        });
        if (!ctx) {
            throw new Error(`[Wilson] Could not get 2d context for canvas: ${ctx}`);
        }
        this.ctx = ctx;
    }
    drawFrame(image) {
        this.ctx.putImageData(new ImageData(
        // @ts-ignore
        image, this.canvasWidth, this.canvasHeight), 0, 0);
    }
    downloadFrame(filename) {
        this.canvas.toBlob((blob) => {
            if (!blob) {
                if (this.verbose) {
                    console.error(`[Wilson] Could not create a blob from a canvas with ID ${this.canvas.id}`);
                }
                return;
            }
            this.downloadBlob(blob, filename);
        });
    }
}
const uniformFunctions = {
    int: (gl, location, value) => gl.uniform1i(location, value),
    float: (gl, location, value) => gl.uniform1f(location, value),
    vec2: (gl, location, value) => gl.uniform2fv(location, value),
    vec3: (gl, location, value) => gl.uniform3fv(location, value),
    vec4: (gl, location, value) => gl.uniform4fv(location, value),
    intArray: (gl, location, value) => gl.uniform1iv(location, value),
    floatArray: (gl, location, value) => gl.uniform1fv(location, value),
    vec2Array: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniform2fv(location, value)
            : gl.uniform2fv(location, value.flat());
    },
    vec3Array: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniform3fv(location, value)
            : gl.uniform3fv(location, value.flat());
    },
    vec4Array: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniform4fv(location, value)
            : gl.uniform4fv(location, value.flat());
    },
    mat2: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniformMatrix2fv(location, false, value)
            : gl.uniformMatrix2fv(location, false, [value[0][0], value[1][0], value[0][1], value[1][1]]);
    },
    mat3: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniformMatrix3fv(location, false, value)
            : gl.uniformMatrix3fv(location, false, [value[0][0], value[1][0], value[2][0], value[0][1], value[1][1], value[2][1], value[0][2], value[1][2], value[2][2]]);
    },
    mat4: (gl, location, value) => {
        return value instanceof Float32Array
            ? gl.uniformMatrix4fv(location, false, value)
            : gl.uniformMatrix4fv(location, false, [value[0][0], value[1][0], value[2][0], value[3][0], value[0][1], value[1][1], value[2][1], value[3][1], value[0][2], value[1][2], value[2][2], value[3][2], value[0][3], value[1][3], value[2][3], value[3][3]]);
    },
};
// Big enough that the per-tile overhead disappears, small enough that one tile is roughly a
// frame's worth of GPU work even for an expensive shader.
const DEFAULT_HIGH_RES_TILE_SIZE = 512;
// Only exists for the duration of a high-res render. Named so that it can't collide with a
// framebuffer the caller made, since creating a pair deletes any existing one with its id.
const HIGH_RES_FRAMEBUFFER_ID = "__wilsonHighResTile";
const XR_MODE = "immersive-vr";
const REFERENCE_SPACE = "local";
// Shared between the layer built when a session starts and every replacement that
// xrFramebufferScale swaps in, so that changing the scale can't quietly change anything
// else about the framebuffer.
const XR_LAYER_OPTIONS = {
    antialias: false,
    depth: false,
    stencil: false,
    alpha: true,
};
// Foveated rendering draws each eye into a smaller offscreen buffer whose pixels are packed
// densely at the center of view and sparsely toward the edges, then un-warps it into the layer.
// Along each axis, a point p in [-1, 1] of that buffer lands on screen at
// c + sinh(kp) / sinh(k) * (the distance from c to the edge on p's side), where c is the center
// of view and k is the strength. Relative to the buffer, that's sinh(k) / k times as many
// pixels per unit of screen at the center and tanh(k) / k at the edges, and sinh has a
// closed-form inverse for the resolve pass. The 1/2s in sinh cancel, so they're left out.
//
// Applets read uv as the point on screen, so the warp has to be applied to uv itself for
// existing shaders to come out right without knowing about it. A warped varying would just be
// interpolated linearly again, so it happens per pixel instead: the uv varying becomes a global
// that main() fills in first thing. Everything is spliced in on the lines it replaces, without
// adding any, so that compile errors still point at the right line of the applet's source.
//
// The mapping itself is exposed to shaders as wilsonUv(), which takes a point of the buffer
// being drawn (wilsonUvLinear is the current pixel's) to the uv it has, so that shaders can find
// where nearby pixels land -- to size a cone that covers a pixel, for instance. It's spliced into
// every shader that declares uv, with or without XR, so that code calling it compiles everywhere;
// without foveation it's the identity, followed by the tile window like uv always has been.
const FOVEATION_UV_DECLARATION = /\bvarying\s+(?:(?:highp|mediump|lowp)\s+)?vec2\s+uv\s*;/;
const FOVEATION_MAIN = /\bvoid\s+main\s*\(\s*(?:void\s*)?\)\s*\{/;
// The uniforms are explicitly highp because the applet's precision statement might come after
// the uv declaration, and because uniforms shared with the vertex shader must match its
// precision exactly.
const FOVEATION_FRAGMENT_DECLARATIONS = "varying highp vec2 wilsonUvLinear; uniform highp vec2 wilsonUvScale; uniform highp vec2 wilsonUvCenter; uniform highp vec2 wilsonFoveaCenter; uniform highp float wilsonFoveaStrength; highp vec2 uv; highp vec2 wilsonUv(highp vec2 p) { if (wilsonFoveaStrength > 0.0) { highp vec2 e = exp(wilsonFoveaStrength * p); highp float s = exp(wilsonFoveaStrength); highp vec2 g = (e - 1.0 / e) / (s - 1.0 / s); p = wilsonFoveaCenter + g * mix(1.0 + wilsonFoveaCenter, 1.0 - wilsonFoveaCenter, step(0.0, g)); } return p * wilsonUvScale + wilsonUvCenter; }";
const FOVEATION_FRAGMENT_MAIN = " uv = wilsonUv(wilsonUvLinear);";
// Un-warps one eye's buffer into its viewport, using Wilson's own vertex shader so that the
// position attribute lines up with every other program's. uvTile spans the viewport no matter
// what the tile window is set to.
const FOVEATION_RESOLVE_SHADER = /* glsl */ `
	precision highp float;

	varying vec2 uvTile;

	uniform sampler2D wilsonFoveatedImage;
	uniform vec2 wilsonFoveaCenter;
	uniform float wilsonFoveaStrength;

	// Written in terms of |x| so that negative inputs don't cancel catastrophically.
	vec2 asinhStable(vec2 x)
	{
		vec2 a = abs(x);
		return sign(x) * log(a + sqrt(a * a + 1.0));
	}

	void main(void)
	{
		vec2 offset = uvTile - wilsonFoveaCenter;
		vec2 extent = mix(1.0 + wilsonFoveaCenter, 1.0 - wilsonFoveaCenter, step(0.0, offset));

		float k = wilsonFoveaStrength;
		float sinhK = 0.5 * (exp(k) - exp(-k));
		vec2 p = asinhStable(offset / extent * sinhK) / k;

		gl_FragColor = texture2D(wilsonFoveatedImage, p * 0.5 + 0.5);
	}
`;
// Below this, the warp's numerator and denominator are both small enough to lose most of their
// precision, and it's indistinguishable from no warp anyway.
const MIN_FOVEATION_STRENGTH = 0.01;
// The xr-standard mapping, in order. Anything past index 5 is device-specific (the Quest's
// thumbrest, for instance) and isn't exposed, and the system/menu button is reserved by the
// runtime and is never visible to the page at all.
const XR_BUTTON_NAMES = ["trigger", "squeeze", "touchpad", "thumbstick", "a", "b"];
function createXRButtonState() {
    return {
        pressed: false,
        value: 0,
    };
}
// KHR_parallel_shader_compile only exposes this one constant.
const COMPLETION_STATUS_KHR = 0x91B1;
// What a pending shader's promise rejects with when the load is abandoned rather than failed,
// which lets whenAllShadersReady() tell "superseded by a newer load" apart from a shader that
// couldn't compile.
class ShaderSupersededError extends Error {
}
export class WilsonGL extends Wilson {
    get xrFramebufferScale() { return __classPrivateFieldGet(this, _WilsonGL_xrFramebufferScale, "f"); }
    set xrFramebufferScale(value) {
        if (value <= 0) {
            if (this.verbose) {
                console.warn("[Wilson] Setting xrFramebufferScale to a nonpositive value has no effect.");
            }
            return;
        }
        // Rebuilding the layer is expensive enough that it's worth not doing it for a write
        // that wouldn't change anything.
        if (value === __classPrivateFieldGet(this, _WilsonGL_xrFramebufferScale, "f")) {
            return;
        }
        __classPrivateFieldSet(this, _WilsonGL_xrFramebufferScale, value, "f");
        if (!__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
            return;
        }
        // framebufferScaleFactor is fixed once a layer exists, so changing the render resolution
        // means building a replacement and swapping it in. That's allowed mid-session, but it
        // reallocates the swapchain and usually costs a frame or two, so this is a coarse quality
        // step to be debounced rather than a per-frame knob.
        __classPrivateFieldGet(this, _WilsonGL_xrData, "f").session.updateRenderState({
            baseLayer: __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createXRBaseLayer).call(this, __classPrivateFieldGet(this, _WilsonGL_xrData, "f").session)
        });
    }
    get xrSupportedFrameRates() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.session.supportedFrameRates; }
    get xrFrameRate() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.session.frameRate; }
    get xrTargetFrameRate() { return __classPrivateFieldGet(this, _WilsonGL_xrTargetFrameRate, "f"); }
    set xrTargetFrameRate(value) {
        __classPrivateFieldSet(this, _WilsonGL_xrTargetFrameRate, value, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyXRTargetFrameRate).call(this);
    }
    get inXR() { return __classPrivateFieldGet(this, _WilsonGL_xrData, "f") !== undefined; }
    get xrSession() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.session; }
    get xrRefSpace() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.refSpace; }
    get xrFramebufferWidth() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.baseLayer.framebufferWidth; }
    get xrFramebufferHeight() { var _c; return (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.baseLayer.framebufferHeight; }
    get xrFoveation() { return __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f"); }
    set xrFoveation(value) {
        if (!(value >= 0) || !Number.isFinite(value)) {
            if (this.verbose) {
                console.warn("[Wilson] xrFoveation must be a nonnegative number.");
            }
            return;
        }
        // The targets aren't deleted here, since this can be set in the middle of an eye
        // that's rendering into one; the next frame cleans them up.
        __classPrivateFieldSet(this, _WilsonGL_xrFoveation, value < MIN_FOVEATION_STRENGTH ? 0 : value, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyCanvasFoveation).call(this);
    }
    get xrFoveationResolution() { return __classPrivateFieldGet(this, _WilsonGL_xrFoveationResolution, "f"); }
    set xrFoveationResolution(value) {
        if (!(value > 0) || !Number.isFinite(value)) {
            if (this.verbose) {
                console.warn("[Wilson] xrFoveationResolution must be a positive number.");
            }
            return;
        }
        // Takes effect on the next eye rendered, which reallocates its target if the size changed.
        __classPrivateFieldSet(this, _WilsonGL_xrFoveationResolution, value, "f");
    }
    get debugFoveationOnCanvas() { return __classPrivateFieldGet(this, _WilsonGL_debugFoveationOnCanvas, "f"); }
    set debugFoveationOnCanvas(value) {
        __classPrivateFieldSet(this, _WilsonGL_debugFoveationOnCanvas, value, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyCanvasFoveation).call(this);
    }
    get debugFoveationCenter() { return [...__classPrivateFieldGet(this, _WilsonGL_debugFoveationCenter, "f")]; }
    set debugFoveationCenter(value) {
        // Clamped just inside the edges, where one side of the warp would have no room at all.
        __classPrivateFieldSet(this, _WilsonGL_debugFoveationCenter, [
            Math.min(Math.max(value[0], -0.999), 0.999),
            Math.min(Math.max(value[1], -0.999), 0.999),
        ], "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyCanvasFoveation).call(this);
    }
    // The size of what the current eye actually renders into.
    get xrEyeWidth() { var _c, _d, _e; return (_d = (_c = __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f")) === null || _c === void 0 ? void 0 : _c.width) !== null && _d !== void 0 ? _d : (_e = __classPrivateFieldGet(this, _WilsonGL_xrViewport, "f")) === null || _e === void 0 ? void 0 : _e.width; }
    get xrEyeHeight() { var _c, _d, _e; return (_d = (_c = __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f")) === null || _c === void 0 ? void 0 : _c.height) !== null && _d !== void 0 ? _d : (_e = __classPrivateFieldGet(this, _WilsonGL_xrViewport, "f")) === null || _e === void 0 ? void 0 : _e.height; }
    get xrControllers() { return __classPrivateFieldGet(this, _WilsonGL_xrControllerList, "f"); }
    getXRController(handedness) {
        return __classPrivateFieldGet(this, _WilsonGL_xrControllerList, "f").find(controller => controller.handedness === handedness);
    }
    // The viewport of the eye currently being rendered, and null outside of a renderFrame call.
    get xrViewport() { return __classPrivateFieldGet(this, _WilsonGL_xrViewport, "f"); }
    constructor(canvas, options) {
        var _c, _d, _e, _f;
        super(canvas, options);
        _WilsonGL_instances.add(this);
        _WilsonGL_useWebGL2.set(this, void 0);
        _WilsonGL_shaderPrograms.set(this, {});
        _WilsonGL_shaderProgramSources.set(this, {});
        // The base class's destroyed flag is private to it, and the deferred shader polling needs
        // to know to stop.
        _WilsonGL_destroyedGPU.set(this, false);
        _WilsonGL_uniforms.set(this, {});
        // The built-in tile window uniforms from the vertex shader. They're kept apart from
        // #uniforms because that map is built by scanning the fragment shader source for
        // declarations, and these are declared in the vertex shader instead. Either location can
        // be null: a fragment shader that ignores uv lets the linker drop the whole chain.
        _WilsonGL_tileUniforms.set(this, {});
        // Likewise for foveation, whose uniforms are spliced into the fragment shader rather than
        // declared by the applet. Both are null for a shader that never declared uv.
        _WilsonGL_foveaUniforms.set(this, {});
        // Every program shares the vertex shader, so they all agree on this. The foveation resolve
        // program is bound to it explicitly so the quad already attached there draws it too.
        _WilsonGL_positionAttribute.set(this, null);
        _WilsonGL_useXRButton.set(this, false);
        _WilsonGL_xrButtonIconPath.set(this, void 0);
        _WilsonGL_xrButton.set(this, null);
        _WilsonGL_xrButtonImg.set(this, null);
        _WilsonGL_xrButtonText.set(this, null);
        // Null until the first check resolves, and null again for the duration of every recheck.
        _WilsonGL_xrIsSupportedNow.set(this, null);
        _WilsonGL_renderXRFrame.set(this, () => { });
        // The single source of truth about the base layer. Its baseLayer is always the one the
        // current frame is rendering into, which is not necessarily the newest one handed to
        // updateRenderState(); #onXRFrame resyncs it from the session at the top of every frame.
        _WilsonGL_xrData.set(this, void 0);
        _WilsonGL_xrRequiredFeatures.set(this, []);
        _WilsonGL_xrOptionalFeatures.set(this, []);
        _WilsonGL_xrFramebufferScale.set(this, 1);
        _WilsonGL_xrTargetFrameRate.set(this, void 0);
        _WilsonGL_lastXRTime.set(this, undefined);
        _WilsonGL_enteringXR.set(this, false);
        _WilsonGL_xrFoveation.set(this, 0);
        _WilsonGL_xrFoveationResolution.set(this, 1);
        // One per view, reallocated whenever that view's viewport or the foveation settings change
        // its size.
        _WilsonGL_xrFoveationTargets.set(this, []);
        // Built the first time a foveated frame needs it, and null after it failed to build.
        _WilsonGL_xrFoveationResolve.set(this, undefined);
        // What useFramebuffer(null) binds while a foveated eye renders, in place of the layer.
        _WilsonGL_xrEyeTarget.set(this, null);
        // The eye's warp, kept so that a shader finishing compilation mid-eye can be brought in line.
        _WilsonGL_xrFoveaCenter.set(this, [0, 0]);
        _WilsonGL_xrFoveaStrength.set(this, 0);
        // Previews foveation on the canvas, with the same strength and resolution as in XR, so that
        // it can be tuned and debugged without a headset.
        _WilsonGL_debugFoveationOnCanvas.set(this, false);
        // In uv coordinates, i.e. [-1, 1] on each axis of the canvas with +y up. Outside of XR there's
        // no frustum to find it from, so it's the middle unless set -- to the mouse position, say, to
        // stand in for gaze tracking.
        _WilsonGL_debugFoveationCenter.set(this, [0, 0]);
        _WilsonGL_canvasFoveationTarget.set(this, null);
        _WilsonGL_xrCallbacks.set(this, {
            onEnter: () => { },
            onExit: () => { },
            onFrameStart: () => { },
            onAvailabilityChange: () => { },
            onVisibilityChange: () => { },
            onControllerConnect: () => { },
            onControllerDisconnect: () => { },
            onButtonDown: () => { },
            onButtonUp: () => { }
        });
        // Keyed on the XRInputSource, whose object identity is stable for as long as the device
        // stays connected.
        _WilsonGL_xrControllerData.set(this, new Map());
        // Rebuilt whenever the set of input sources changes, so that applets can hold onto it for
        // the duration of a frame without it being reallocated underneath them.
        _WilsonGL_xrControllerList.set(this, []);
        // Used to restore the eye viewport correctly when switching back to the
        // headset's framebuffer.
        _WilsonGL_xrViewport.set(this, null);
        // Tracked separately from #xrIsSupportedNow, which every check resets to null before it
        // knows the answer, so that a check whose result matches the last one reported can tell.
        _WilsonGL_lastReportedXRAvailability.set(this, null);
        // Needs to be an arrow function to maintain its binding when passed to addEventListener
        _WilsonGL_onDeviceChange.set(this, () => {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_checkXRSupport).call(this);
        });
        _WilsonGL_onPageFocus.set(this, () => {
            if (!document.hidden && __classPrivateFieldGet(this, _WilsonGL_xrIsSupportedNow, "f") !== true && !this.inXR) {
                __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_checkXRSupport).call(this);
            }
        });
        // Set when drawFrame() had to bail because the shader wasn't linked yet, so that
        // #finalizeShader can honor the request as soon as it can. Without this, a caller that
        // only draws when something changes would drop its one and only draw and stay blank.
        _WilsonGL_drawFrameRequestedWhilePending.set(this, false);
        // So that skipping a draw for a shader that failed to compile is reported once per shader
        // rather than every frame.
        _WilsonGL_warnedAboutMissingPrograms.set(this, new Set());
        _WilsonGL_numShaders.set(this, 0);
        _WilsonGL_currentShaderId.set(this, "0");
        _WilsonGL_currentProgram.set(this, null);
        // KHR_parallel_shader_compile lets the driver compile and link on its own threads, but
        // any question about the result -- COMPILE_STATUS, LINK_STATUS, getAttribLocation,
        // getUniformLocation -- blocks the main thread until it's finished, which is the exact
        // stall the extension exists to remove. So everything after linkProgram is deferred
        // until COMPLETION_STATUS_KHR says the program is done.
        _WilsonGL_parallelCompileSupported.set(this, false);
        _WilsonGL_pendingShaders.set(this, {});
        _WilsonGL_pendingUniforms.set(this, {});
        _WilsonGL_pollPendingShadersScheduled.set(this, false);
        // GPU timing. EXT_disjoint_timer_query measures how long the GPU spent on a range of
        // commands, which is the only honest way to profile a fragment-bound renderer: rAF deltas
        // tell you when frames landed, not how much headroom is left, and they cap out at the
        // display refresh rate no matter how fast the shader is.
        //
        // Results come back asynchronously -- typically one to three frames later -- so queries
        // are pooled and polled rather than waited on. Reading a result before it's available
        // would stall the pipeline and defeat the purpose.
        _WilsonGL_gpuTimerExtension.set(this, null);
        _WilsonGL_gpuTimerUsesWebGL2Api.set(this, false);
        _WilsonGL_gpuTimerPool.set(this, []);
        _WilsonGL_gpuTimerPending.set(this, []);
        _WilsonGL_gpuTimerActive.set(this, null);
        _WilsonGL_gpuTimerDepth.set(this, 0);
        _WilsonGL_lastGpuFrameTime.set(this, undefined);
        _WilsonGL_averageGpuFrameTime.set(this, undefined);
        // If results stop arriving (a lost or hung context), stop allocating queries forever.
        _WilsonGL_maxPendingGpuTimers.set(this, 8);
        this.useGpuTiming = false;
        // Weight of each new sample in the running average. Low enough to ride out a single
        // expensive frame, high enough to follow a real change within a few frames.
        this.gpuTimingSmoothing = 0.15;
        _WilsonGL_framebuffers.set(this, {});
        _WilsonGL_textures.set(this, {});
        _WilsonGL_currentFramebufferId.set(this, null);
        _WilsonGL_currentTextureId.set(this, null);
        _WilsonGL_positionBuffers.set(this, []);
        _WilsonGL_shaders.set(this, []);
        this.resizeCanvasGPU = () => {
            this.gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
        };
        // Rendering a big image in a single draw stalls the GPU for long enough that the
        // compositor stops answering, and the readPixels that has to follow it blocks the main
        // thread for the entire time. Both problems come from the size of one operation, so both
        // go away if the image is rendered as a grid of ordinary-sized tiles with a yield in
        // between: every tile is about a frame's worth of work, and the page stays responsive the
        // whole way through. It also lifts the resolution ceiling, since no single texture ever
        // has to be as large as the finished image.
        // Two of these at once would interleave their tiles and fight over the same GL state, so
        // a second call waits for the first to finish instead of corrupting both.
        _WilsonGL_highResRenderQueue.set(this, Promise.resolve());
        _WilsonGL_onXRFrame.set(this, (time, frame) => {
            var _c;
            if (!__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
                return;
            }
            const deltaTime = time - ((_c = __classPrivateFieldGet(this, _WilsonGL_lastXRTime, "f")) !== null && _c !== void 0 ? _c : time);
            __classPrivateFieldSet(this, _WilsonGL_lastXRTime, time, "f");
            const { session, refSpace } = __classPrivateFieldGet(this, _WilsonGL_xrData, "f");
            // Queue the next frame first so an exception mid-render doesn't stall the loop.
            session.requestAnimationFrame(__classPrivateFieldGet(this, _WilsonGL_onXRFrame, "f"));
            // updateRenderState() takes effect asynchronously, so a layer swapped in by
            // xrFramebufferScale isn't the one this frame renders into until the runtime says it is.
            // The session's own render state is the only thing that knows which layer that is, so
            // everything else reads #xrData.baseLayer and this keeps it honest.
            const baseLayer = session.renderState.baseLayer;
            if (!baseLayer) {
                __classPrivateFieldSet(this, _WilsonGL_lastXRTime, undefined, "f");
                return;
            }
            if (baseLayer !== __classPrivateFieldGet(this, _WilsonGL_xrData, "f").baseLayer) {
                __classPrivateFieldGet(this, _WilsonGL_xrData, "f").baseLayer = baseLayer;
            }
            if (session.visibilityState === "hidden") {
                // Treat skipped frames as a discontinuity.
                __classPrivateFieldSet(this, _WilsonGL_lastXRTime, undefined, "f");
                // The runtime has taken input for a system menu, and it won't report the releases.
                // Without this, a button held when the menu opened would still read as pressed once
                // the applet comes back.
                for (const { controller } of __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").values()) {
                    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_releaseXRControllerButtons).call(this, controller, true);
                }
                return;
            }
            // Deliberately ahead of the viewer pose check below: a controller's buttons and axes are
            // still perfectly valid on a frame where head tracking dropped out, and skipping the poll
            // would swallow every button event that happened during it.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_updateXRControllers).call(this, frame, refSpace);
            const pose = frame.getViewerPose(refSpace);
            // Null when tracking is temporarily lost — skip the frame.
            if (!pose) {
                __classPrivateFieldSet(this, _WilsonGL_lastXRTime, undefined, "f");
                return;
            }
            // This binds the framebuffer directly since useFramebuffer() early-returns
            // if the ID matches the current one, and both the canvas and the XR framebuffer
            // use null as their ID.
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, baseLayer.framebuffer);
            __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, null, "f");
            this.gl.clear(this.gl.COLOR_BUFFER_BIT);
            const { views } = pose;
            // Give the callback a predictable, full-framebuffer viewport; the loop below
            // sets the per-eye viewport before each view renders.
            this.gl.viewport(0, 0, baseLayer.framebufferWidth, baseLayer.framebufferHeight);
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onFrameStart({
                time,
                deltaTime,
                frame,
                pose
            });
            // Turning foveation off can happen mid-eye, so its targets are only freed here, where
            // nothing can be rendering into them.
            const resolve = __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f") > 0 ? __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getFoveationResolve).call(this) : null;
            if (!resolve && __classPrivateFieldGet(this, _WilsonGL_xrFoveationTargets, "f").length !== 0) {
                __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTargets).call(this);
            }
            try {
                // One view per eye (two for stereo VR), sharing the framebuffer via side-by-side viewports.
                for (let viewIndex = 0; viewIndex < views.length; viewIndex++) {
                    const view = views[viewIndex];
                    // Each eye renders into its full share of the framebuffer; requestViewportScale
                    // is the other way to trade quality for frame time, but tethered headsets
                    // widely ignore it, so xrFramebufferScale is the only one Wilson exposes.
                    const viewport = baseLayer.getViewport(view);
                    if (!viewport) {
                        // Skip this eye, not the whole frame
                        continue;
                    }
                    __classPrivateFieldSet(this, _WilsonGL_xrViewport, viewport, "f");
                    let target = null;
                    if (resolve) {
                        target = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_sizeFoveationTarget).call(this, __classPrivateFieldGet(this, _WilsonGL_xrFoveationTargets, "f")[viewIndex], viewport.width, viewport.height);
                        __classPrivateFieldGet(this, _WilsonGL_xrFoveationTargets, "f")[viewIndex] = target;
                    }
                    if (target) {
                        __classPrivateFieldSet(this, _WilsonGL_xrEyeTarget, target, "f");
                        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, target.framebuffer);
                        this.gl.viewport(0, 0, target.width, target.height);
                        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
                        // The target stands in for the layer, which is framebuffer null.
                        __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, null, "f");
                        // The center of view is wherever the eye's forward axis lands, which is
                        // off-center since every eye's frustum is asymmetric.
                        const projection = view.projectionMatrix;
                        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, -projection[8], -projection[9], __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f"));
                    }
                    else {
                        this.gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
                    }
                    __classPrivateFieldGet(this, _WilsonGL_renderXRFrame, "f").call(this, {
                        projectionMatrix: view.projectionMatrix,
                        cameraToWorld: view.transform.matrix,
                        eye: view.eye,
                        viewIndex,
                        view,
                    });
                    if (resolve && target) {
                        __classPrivateFieldSet(this, _WilsonGL_xrEyeTarget, null, "f");
                        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, baseLayer.framebuffer);
                        this.gl.viewport(viewport.x, viewport.y, viewport.width, viewport.height);
                        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_resolveFoveatedEye).call(this, resolve, target);
                    }
                }
            }
            finally {
                __classPrivateFieldSet(this, _WilsonGL_xrViewport, null, "f");
                if (resolve) {
                    // Draws outside an eye -- in onFrameStart, say -- aren't warped.
                    __classPrivateFieldSet(this, _WilsonGL_xrEyeTarget, null, "f");
                    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, 0, 0, 0);
                    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, baseLayer.framebuffer);
                    __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, null, "f");
                }
            }
        }
        // Needs to be an arrow function to maintain its binding when passed to addEventListener.
        );
        // Needs to be an arrow function to maintain its binding when passed to addEventListener.
        _WilsonGL_onXRInputSourcesChange.set(this, () => {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_syncXRControllers).call(this);
        });
        _WilsonGL_onXREnd.set(this, () => {
            var _c;
            const session = (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.session;
            const disconnected = __classPrivateFieldGet(this, _WilsonGL_xrControllerList, "f");
            __classPrivateFieldSet(this, _WilsonGL_xrData, undefined, "f");
            __classPrivateFieldSet(this, _WilsonGL_lastXRTime, undefined, "f");
            __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").clear();
            __classPrivateFieldSet(this, _WilsonGL_xrControllerList, [], "f");
            // They're sized to the headset, so there's no use for them until the next session.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTargets).call(this);
            // Back to the canvas preview, if there is one.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyCanvasFoveation).call(this);
            // This binds the framebuffer directly since useFramebuffer() early-returns
            // if the ID matches the current one, and both the canvas and the XR framebuffer
            // use null as their ID.
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, null, "f");
            this.resizeCanvasGPU();
            this.animationFrameLoopPaused = false;
            // Every controller goes away with the session, so applets holding onto them hear about
            // it the same way they would if a controller had been switched off mid-session.
            if (session) {
                for (const controller of disconnected) {
                    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_releaseXRControllerButtons).call(this, controller, false);
                    controller.targetRay = null;
                    controller.grip = null;
                    __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onControllerDisconnect(controller);
                }
            }
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onExit();
        });
        __classPrivateFieldSet(this, _WilsonGL_useWebGL2, (_c = options.useWebGL2) !== null && _c !== void 0 ? _c : true, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_initXR).call(this, options.xrOptions);
        const getContextOptions = {
            xrCompatible: true,
            powerPreference: "high-performance",
            antialias: false,
            depth: false,
            stencil: false,
        };
        const gl = __classPrivateFieldGet(this, _WilsonGL_useWebGL2, "f")
            ? (_d = canvas.getContext("webgl2", getContextOptions)) !== null && _d !== void 0 ? _d : canvas.getContext("webgl", getContextOptions)
            : canvas.getContext("webgl", getContextOptions);
        if (!gl) {
            throw new Error("[Wilson] Failed to get WebGL or WebGL2 context.");
        }
        this.gl = gl;
        __classPrivateFieldSet(this, _WilsonGL_parallelCompileSupported, this.gl.getExtension("KHR_parallel_shader_compile") !== null, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_initGpuTiming).call(this, (_e = options.useGpuTiming) !== null && _e !== void 0 ? _e : false);
        if (this.gl instanceof WebGL2RenderingContext
            && !this.gl.getExtension("EXT_color_buffer_float")
            && this.verbose) {
            console.warn("[Wilson] No support for float textures.");
        }
        else if (this.gl instanceof WebGLRenderingContext
            && !this.gl.getExtension("OES_texture_float")
            && this.verbose) {
            console.warn("[Wilson] No support for float textures.");
        }
        if ("drawingBufferColorSpace" in this.gl && this.useP3ColorSpace) {
            this.gl.drawingBufferColorSpace = "display-p3";
        }
        if ("shader" in options) {
            this.loadShader({
                shader: options.shader,
                uniforms: options.uniforms,
            });
        }
        else if ("shaders" in options) {
            // The first one is the current shader, rather than whichever happens to be last
            // in the object -- the rest are loaded without switching away from it.
            for (const [index, [id, shader]] of Object.entries(options.shaders).entries()) {
                this.loadShader({
                    id,
                    shader,
                    uniforms: (_f = options.uniforms) === null || _f === void 0 ? void 0 : _f[id],
                    use: index === 0,
                });
            }
        }
        else {
            throw new Error("[Wilson] Must provide either a single shader or multiple shaders.");
        }
    }
    drawFrame() {
        // A shader that's still linking has no program to draw with.
        if (__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_pollPendingShaders).call(this);
            if (__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]) {
                __classPrivateFieldSet(this, _WilsonGL_drawFrameRequestedWhilePending, true, "f");
                return;
            }
        }
        // A shader that failed to compile has no program either, and drawing anyway would use
        // whichever one happened to be bound last -- output that looks plausible enough to hide
        // the failure. Its compile error was already reported when it failed.
        if (!__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]) {
            if (this.verbose && !__classPrivateFieldGet(this, _WilsonGL_warnedAboutMissingPrograms, "f").has(__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f"))) {
                __classPrivateFieldGet(this, _WilsonGL_warnedAboutMissingPrograms, "f").add(__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f"));
                console.warn(`[Wilson] Skipped drawing with the shader with id ${__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")}, since it failed to compile.`);
            }
            return;
        }
        this.beginGpuTimer();
        // The canvas preview of foveation has no frame to wrap like XR does, so a draw to the
        // canvas goes through the warped buffer and is resolved on the spot. Draws to any other
        // framebuffer are already warped by the uniforms and are sampled in that warped space by
        // a later pass, so they're left alone.
        const resolve = (__classPrivateFieldGet(this, _WilsonGL_debugFoveationOnCanvas, "f")
            && __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f") > 0
            && !__classPrivateFieldGet(this, _WilsonGL_xrData, "f")
            && __classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f") === null) ? __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getFoveationResolve).call(this) : null;
        if (resolve) {
            const target = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_sizeFoveationTarget).call(this, __classPrivateFieldGet(this, _WilsonGL_canvasFoveationTarget, "f"), this.canvasWidth, this.canvasHeight);
            __classPrivateFieldSet(this, _WilsonGL_canvasFoveationTarget, target, "f");
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, target.framebuffer);
            this.gl.viewport(0, 0, target.width, target.height);
            this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_resolveFoveatedEye).call(this, resolve, target);
        }
        else {
            this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
        }
        this.endGpuTimer();
    }
    loadShader({ id = __classPrivateFieldGet(this, _WilsonGL_numShaders, "f").toString(), shader, uniforms = {}, use = true }) {
        var _c;
        const vertexShaderSource = __classPrivateFieldGet(_b, _b, "f", _WilsonGL_vertexShaderSource);
        // A second load of the same id while the first is still in flight: the old attempt
        // is never going to be used, so drop it rather than letting it finalize on top of us.
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_discardPendingShader).call(this, id);
        const vertexShader = this.gl.createShader(this.gl.VERTEX_SHADER);
        const fragShader = this.gl.createShader(this.gl.FRAGMENT_SHADER);
        if (!vertexShader || !fragShader) {
            throw new Error(`[Wilson] Couldn't create shader: ${vertexShader}, ${fragShader}`);
        }
        const shaderProgram = this.gl.createProgram();
        if (!shaderProgram) {
            throw new Error(`[Wilson] Couldn't create shader program. Full shader source: ${shader}`);
        }
        __classPrivateFieldGet(this, _WilsonGL_shaderProgramSources, "f")[id] = shader;
        __classPrivateFieldSet(this, _WilsonGL_numShaders, (_c = __classPrivateFieldGet(this, _WilsonGL_numShaders, "f"), _c++, _c), "f");
        this.gl.attachShader(shaderProgram, vertexShader);
        this.gl.attachShader(shaderProgram, fragShader);
        this.gl.shaderSource(vertexShader, vertexShaderSource);
        this.gl.shaderSource(fragShader, __classPrivateFieldGet(_b, _b, "m", _WilsonGL_injectFoveation).call(_b, shader));
        this.gl.compileShader(vertexShader);
        this.gl.compileShader(fragShader);
        this.gl.linkProgram(shaderProgram);
        __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id] = {
            program: shaderProgram,
            vertexShader,
            fragShader,
            vertexShaderSource,
            source: shader,
            uniforms,
            callbacks: [],
            previousShaderId: __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f"),
        };
        // A used shader becomes current immediately, since callers rely on that to address it
        // with the default shader argument of setUniforms. That holds while it's pending;
        // #useProgram just has nothing to bind yet. A shader loaded with use: false never
        // becomes current here -- #finalizeShader binds it only to set it up, and puts the
        // current program back before it returns.
        if (use) {
            __classPrivateFieldSet(this, _WilsonGL_currentShaderId, id, "f");
        }
        if (__classPrivateFieldGet(this, _WilsonGL_parallelCompileSupported, "f")) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_schedulePollPendingShaders).call(this);
        }
        else {
            // Without the extension there's nothing to wait for -- the driver has already
            // done the work synchronously inside compileShader/linkProgram.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_finalizeShader).call(this, id);
        }
    }
    // Resolves once the shader is drawable, or rejects with the compile/link error. Since
    // compilation is deferred off the main thread, a shader is generally not drawable in the
    // same tick that loadShader() is called, and callers that only draw on demand need to know
    // when to ask for that first frame.
    shaderReady(id = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")) {
        if (__classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_shaderReadyNow).call(this, id)) {
            return Promise.resolve();
        }
        const pending = __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
        if (!pending) {
            return Promise.reject(new Error(`[Wilson] No shader with id ${id}.`));
        }
        return new Promise((resolve, reject) => pending.callbacks.push({ resolve, reject }));
    }
    // Resolves once nothing is left compiling, or rejects with the first compile/link error.
    // Shaders requested while this is being awaited are waited on too, so a load kicked off in
    // response to the first batch finishing doesn't slip past an in-flight await, and calling
    // this again always reflects what's pending at that moment.
    async allShadersReady() {
        while (__classPrivateFieldGet(this, _WilsonGL_instances, "a", _WilsonGL_numPendingShaders_get) !== 0) {
            const results = await Promise.allSettled(Object.keys(__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")).map(id => this.shaderReady(id)));
            for (const result of results) {
                // A shader that was replaced mid-flight isn't a failure -- the load that
                // replaced it is pending in its place, and the next pass waits on that.
                if (result.status === "rejected"
                    && !(result.reason instanceof ShaderSupersededError)) {
                    throw result.reason;
                }
            }
        }
    }
    get gpuTimingSupported() { return __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f") !== null; }
    // Milliseconds of GPU time for the most recently completed measurement, or undefined if
    // none has finished yet.
    get lastGpuFrameTime() { return __classPrivateFieldGet(this, _WilsonGL_lastGpuFrameTime, "f"); }
    // Exponential moving average of the above, which is what a resolution controller wants.
    get averageGpuFrameTime() { return __classPrivateFieldGet(this, _WilsonGL_averageGpuFrameTime, "f"); }
    // Opens a GPU timing range. Nested calls are folded into the outermost one, since only a
    // single TIME_ELAPSED query may be active at a time -- so wrapping several drawFrame()
    // calls (both eyes of an XR frame, say) measures them together.
    beginGpuTimer() {
        var _c;
        var _d, _e;
        if (!this.useGpuTiming || !__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f")) {
            return;
        }
        if ((__classPrivateFieldSet(this, _WilsonGL_gpuTimerDepth, (_e = __classPrivateFieldGet(this, _WilsonGL_gpuTimerDepth, "f"), _d = _e++, _e), "f"), _d) > 0) {
            return;
        }
        this.pollGpuTimers();
        const query = (_c = __classPrivateFieldGet(this, _WilsonGL_gpuTimerPool, "f").pop()) !== null && _c !== void 0 ? _c : __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createGpuTimerQuery).call(this);
        if (!query) {
            __classPrivateFieldSet(this, _WilsonGL_gpuTimerDepth, 0, "f");
            return;
        }
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerActive, query, "f");
        if (__classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")) {
            this.gl.beginQuery(__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").TIME_ELAPSED_EXT, query);
        }
        else {
            __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").beginQueryEXT(__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").TIME_ELAPSED_EXT, query);
        }
    }
    endGpuTimer() {
        var _c;
        if (!__classPrivateFieldGet(this, _WilsonGL_gpuTimerActive, "f") || __classPrivateFieldGet(this, _WilsonGL_gpuTimerDepth, "f") === 0) {
            return;
        }
        if (__classPrivateFieldSet(this, _WilsonGL_gpuTimerDepth, (_c = __classPrivateFieldGet(this, _WilsonGL_gpuTimerDepth, "f"), --_c), "f") > 0) {
            return;
        }
        if (__classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")) {
            this.gl.endQuery(__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").TIME_ELAPSED_EXT);
        }
        else {
            __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").endQueryEXT(__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").TIME_ELAPSED_EXT);
        }
        __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").push(__classPrivateFieldGet(this, _WilsonGL_gpuTimerActive, "f"));
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerActive, null, "f");
        // Drop the oldest measurements rather than growing without bound. These are deleted
        // rather than pooled because their results were never read, and reusing a query whose
        // result is still outstanding is asking for trouble.
        while (__classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").length > __classPrivateFieldGet(this, _WilsonGL_maxPendingGpuTimers, "f")) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteGpuTimerQuery).call(this, __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").shift());
        }
    }
    // Collects whatever results the driver has finished. Called automatically by
    // beginGpuTimer, and safe to call directly if timing without drawing.
    pollGpuTimers() {
        if (!__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f") || __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").length === 0) {
            return;
        }
        // A disjoint means the GPU was interrupted (clock change, context switch) and every
        // in-flight timing is untrustworthy. Reading the flag also clears it.
        if (this.gl.getParameter(__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").GPU_DISJOINT_EXT)) {
            for (const query of __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f")) {
                __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteGpuTimerQuery).call(this, query);
            }
            __classPrivateFieldSet(this, _WilsonGL_gpuTimerPending, [], "f");
            return;
        }
        // Results complete in order, so the first one that isn't ready ends the sweep.
        while (__classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").length > 0) {
            const query = __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f")[0];
            const available = __classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")
                ? this.gl.getQueryParameter(query, this.gl.QUERY_RESULT_AVAILABLE)
                : __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").getQueryObjectEXT(query, __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").QUERY_RESULT_AVAILABLE_EXT);
            if (!available) {
                return;
            }
            __classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f").shift();
            const nanoseconds = __classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")
                ? this.gl.getQueryParameter(query, this.gl.QUERY_RESULT)
                : __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").getQueryObjectEXT(query, __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").QUERY_RESULT_EXT);
            __classPrivateFieldGet(this, _WilsonGL_gpuTimerPool, "f").push(query);
            __classPrivateFieldSet(this, _WilsonGL_lastGpuFrameTime, nanoseconds / 1000000, "f");
            __classPrivateFieldSet(this, _WilsonGL_averageGpuFrameTime, __classPrivateFieldGet(this, _WilsonGL_averageGpuFrameTime, "f") === undefined
                ? __classPrivateFieldGet(this, _WilsonGL_lastGpuFrameTime, "f")
                : __classPrivateFieldGet(this, _WilsonGL_averageGpuFrameTime, "f")
                    + this.gpuTimingSmoothing * (__classPrivateFieldGet(this, _WilsonGL_lastGpuFrameTime, "f") - __classPrivateFieldGet(this, _WilsonGL_averageGpuFrameTime, "f")), "f");
        }
    }
    resetGpuTimings() {
        __classPrivateFieldSet(this, _WilsonGL_lastGpuFrameTime, undefined, "f");
        __classPrivateFieldSet(this, _WilsonGL_averageGpuFrameTime, undefined, "f");
    }
    setUniform(name, value, shader = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")) {
        var _c;
        var _d;
        if (__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[shader]) {
            ((_c = (_d = __classPrivateFieldGet(this, _WilsonGL_pendingUniforms, "f"))[shader]) !== null && _c !== void 0 ? _c : (_d[shader] = {}))[name] = value;
            return;
        }
        // A shader that failed to compile leaves neither a pending entry nor a uniform map.
        if (!__classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader]) {
            return;
        }
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[shader]);
        if (__classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name] !== undefined) {
            const { location, type } = __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name];
            const uniformFunction = uniformFunctions[type];
            __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name].value = value;
            uniformFunction(this.gl, location, value);
        }
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_restoreCurrentProgram).call(this);
    }
    setUniforms(uniforms, shader = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")) {
        var _c;
        var _d;
        if (__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[shader]) {
            Object.assign((_c = (_d = __classPrivateFieldGet(this, _WilsonGL_pendingUniforms, "f"))[shader]) !== null && _c !== void 0 ? _c : (_d[shader] = {}), uniforms);
            return;
        }
        // A shader that failed to compile leaves neither a pending entry nor a uniform map.
        if (!__classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader]) {
            return;
        }
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[shader]);
        for (const [name, value] of Object.entries(uniforms)) {
            if (__classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name] === undefined) {
                continue;
            }
            const { location, type } = __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name];
            const uniformFunction = uniformFunctions[type];
            __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shader][name].value = value;
            uniformFunction(this.gl, location, value);
        }
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_restoreCurrentProgram).call(this);
    }
    useShader(id) {
        __classPrivateFieldSet(this, _WilsonGL_currentShaderId, id, "f");
        if (__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id]) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id]);
        }
    }
    createFramebufferTexturePair({ id, width, height, textureType }) {
        const currentFramebufferId = __classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f");
        const currentTextureId = __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f");
        // Delete any existing pair with this ID so they don't leak.
        this.deleteFramebufferTexturePair(id);
        // Set default width and height.
        if (this.inXR) {
            width !== null && width !== void 0 ? width : (width = this.xrFramebufferWidth);
            height !== null && height !== void 0 ? height : (height = this.xrFramebufferHeight);
            if (width === undefined || height === undefined) {
                throw new Error("[Wilson] Cannot get XR framebuffer size.");
            }
        }
        else {
            width !== null && width !== void 0 ? width : (width = this.canvasWidth);
            height !== null && height !== void 0 ? height : (height = this.canvasHeight);
        }
        if (textureType !== "unsignedByte" && textureType !== "float") {
            throw new Error(`[Wilson] Invalid texture type "${textureType}".`);
        }
        const framebuffer = this.gl.createFramebuffer();
        if (!framebuffer) {
            throw new Error(`[Wilson] Couldn't create a framebuffer with id ${id}.`);
        }
        const texture = this.gl.createTexture();
        if (!texture) {
            throw new Error(`[Wilson] Couldn't create a texture with id ${id}.`);
        }
        this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
        __classPrivateFieldSet(this, _WilsonGL_currentTextureId, id, "f");
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, (textureType === "float" && this.gl instanceof WebGL2RenderingContext)
            ? this.gl.RGBA32F
            : this.gl.RGBA, width, height, 0, this.gl.RGBA, textureType === "float"
            ? this.gl.FLOAT
            : this.gl.UNSIGNED_BYTE, null);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.NEAREST);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.NEAREST);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE);
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, framebuffer);
        __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, id, "f");
        this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, texture, 0);
        __classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id] = framebuffer;
        __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id] = {
            texture,
            width,
            height,
            type: textureType,
        };
        this.useFramebuffer(currentFramebufferId);
        this.useTexture(currentTextureId);
    }
    deleteFramebufferTexturePair(id) {
        if (__classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id]) {
            // Deleting a bound framebuffer makes WebGL revert the binding to the default one,
            // so the cached ID has to follow.
            if (__classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f") === id) {
                __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, null, "f");
            }
            this.gl.deleteFramebuffer(__classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id]);
            delete __classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id];
        }
        if (__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id]) {
            // Likewise, deleting a bound texture reverts the binding to null.
            if (__classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f") === id) {
                __classPrivateFieldSet(this, _WilsonGL_currentTextureId, null, "f");
            }
            this.gl.deleteTexture(__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].texture);
            delete __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id];
        }
    }
    useFramebuffer(id) {
        if (id === __classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f")) {
            return;
        }
        if (id !== null && !__classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id]) {
            throw new Error(`[Wilson] No framebuffer with ID ${id}.`);
        }
        __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, id, "f");
        if (id === null) {
            // A foveated eye renders into its warped buffer, which is resolved into the layer
            // once the eye is done.
            if (__classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f")) {
                this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f").framebuffer);
                this.gl.viewport(0, 0, __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f").width, __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f").height);
                return;
            }
            if (__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
                this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, __classPrivateFieldGet(this, _WilsonGL_xrData, "f").baseLayer.framebuffer);
                if (__classPrivateFieldGet(this, _WilsonGL_xrViewport, "f")) {
                    const { x, y, width, height } = __classPrivateFieldGet(this, _WilsonGL_xrViewport, "f");
                    this.gl.viewport(x, y, width, height);
                }
                return;
            }
            this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
            this.gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
            return;
        }
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, __classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id]);
        const { width, height } = __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id];
        this.gl.viewport(0, 0, width, height);
    }
    useTexture(id) {
        if (id === __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f")) {
            return;
        }
        if (id !== null && !__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id]) {
            throw new Error(`[Wilson] No texture with ID ${id}.`);
        }
        __classPrivateFieldSet(this, _WilsonGL_currentTextureId, id, "f");
        if (id === null) {
            this.gl.bindTexture(this.gl.TEXTURE_2D, null);
            return;
        }
        this.gl.bindTexture(this.gl.TEXTURE_2D, __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].texture);
    }
    // Omitting data, or passing null, reallocates the texture at its current size with every
    // channel zeroed, which is how you throw away what's in it.
    setTexture({ id, data = null, }) {
        if (!__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id]) {
            throw new Error(`[Wilson] Tried to set a texture with id ${id}, but it doesn't exist.`);
        }
        if ((data instanceof Uint8Array && __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type !== "unsignedByte")
            || (data instanceof Float32Array && __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type !== "float")) {
            throw new Error(`[Wilson] Tried to set a texture with id ${id}, but the data type does not match the texture type (the data type should be a ${__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type === 'unsignedByte' ? 'Uint8Array' : 'Float32Array'}).`);
        }
        const oldId = __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f");
        this.useTexture(id);
        // texImage2D() with null is meant to hand back zeroed storage, but browsers are free
        // to skip the reallocation when the size and format haven't changed, which leaves
        // whatever was in the texture sitting there -- with no GL error to say so. Uploading
        // the zeros is the only way to be sure it's actually been cleared.
        const pixels = data === null
            ? (__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type === "float"
                ? new Float32Array(__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].width * __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].height * 4)
                : new Uint8Array(__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].width * __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].height * 4))
            : data;
        if (pixels instanceof Uint8Array || pixels instanceof Float32Array) {
            this.gl.texImage2D(this.gl.TEXTURE_2D, 0, (__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type === "float" && this.gl instanceof WebGL2RenderingContext)
                ? this.gl.RGBA32F
                : this.gl.RGBA, __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].width, __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].height, 0, this.gl.RGBA, __classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].type === "float"
                ? this.gl.FLOAT
                : this.gl.UNSIGNED_BYTE, pixels);
        }
        else {
            this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, pixels);
        }
        this.useTexture(oldId);
    }
    readPixels(options) {
        const defaultOptions = {
            row: 0,
            col: 0,
            height: this.canvasHeight,
            width: this.canvasWidth,
            format: "unsignedByte",
        };
        const { row, col, height, width, format } = { ...defaultOptions, ...(options !== null && options !== void 0 ? options : {}) };
        const pixels = format === "float"
            ? new Float32Array(width * height * 4)
            : new Uint8Array(width * height * 4);
        this.gl.readPixels(col, row, width, height, this.gl.RGBA, format === "float"
            ? this.gl.FLOAT
            : this.gl.UNSIGNED_BYTE, pixels);
        return pixels;
    }
    downloadFrame(filename, drawNewFrame = true) {
        if (drawNewFrame) {
            this.drawFrame();
        }
        this.canvas.toBlob((blob) => {
            if (!blob) {
                console.error("[Wilson] Could not create a canvas blob");
                return;
            }
            this.downloadBlob(blob, filename);
        });
    }
    async readHighResPixels({ resolution = Math.round(Math.sqrt(this.canvasWidth * this.canvasHeight)), uniforms = {}, format = "unsignedByte", tileSize, render, }) {
        return __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_queueHighResRender).call(this, async () => {
            const { width, height } = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getHighResDimensions).call(this, resolution);
            await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_highResShadersReady).call(this, render, __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f"));
            // format picks the element type of both this and every tile at once, which is more
            // than the union can express, so the copy below asserts what it already knows.
            const pixels = format === "float"
                ? new Float32Array(width * height * 4)
                : new Uint8Array(width * height * 4);
            const imageRowLength = width * 4;
            await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_renderHighResTiles).call(this, {
                width,
                height,
                tileSize: __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getHighResTileSize).call(this, tileSize),
                format,
                uniforms,
                render: render !== null && render !== void 0 ? render : (() => this.drawFrame()),
                onTile: (tile) => {
                    const tileRowLength = tile.width * 4;
                    // readPixels counts rows up from the bottom of the tile, so the last one
                    // it hands back is the one that belongs at the tile's top edge.
                    for (let i = 0; i < tile.height; i++) {
                        pixels.set(tile.pixels.subarray(i * tileRowLength, (i + 1) * tileRowLength), (tile.row + tile.height - 1 - i) * imageRowLength + tile.col * 4);
                    }
                },
            });
            return { pixels, width, height };
        });
    }
    async downloadHighResFrame({ filename, resolution = Math.round(Math.sqrt(this.canvasWidth * this.canvasHeight)), uniforms = {}, tileSize, render, }) {
        // The tiles come back holding whatever the drawing buffer holds, so the png has to be
        // tagged with the drawing buffer's color space rather than the display's gamut. Those
        // two come apart on an sRGB monitor: the buffer is still p3 there, and calling the
        // pixels srgb is what made downloads come out looking washed out next to the canvas.
        const colorSpace = __classPrivateFieldGet(this, _WilsonGL_instances, "a", _WilsonGL_drawingBufferColorSpace_get);
        const blob = await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_queueHighResRender).call(this, async () => {
            const { width, height } = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getHighResDimensions).call(this, resolution);
            await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_highResShadersReady).call(this, render, __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f"));
            const encoder = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createHighResEncoder).call(this, { width, height, colorSpace });
            try {
                await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_renderHighResTiles).call(this, {
                    width,
                    height,
                    tileSize: __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_getHighResTileSize).call(this, tileSize),
                    format: "unsignedByte",
                    uniforms,
                    render: render !== null && render !== void 0 ? render : (() => this.drawFrame()),
                    onTile: tile => encoder.addTile(tile),
                });
                return await encoder.finish();
            }
            finally {
                encoder.destroy();
            }
        });
        if (!blob) {
            if (this.verbose) {
                console.error("[Wilson] Could not create a canvas blob.");
            }
            return;
        }
        this.downloadBlob(blob, filename);
    }
    async enterXR() {
        if (this.inXR || __classPrivateFieldGet(this, _WilsonGL_enteringXR, "f") || __classPrivateFieldGet(this, _WilsonGL_xrIsSupportedNow, "f") === false) {
            return false;
        }
        __classPrivateFieldSet(this, _WilsonGL_enteringXR, true, "f");
        if (!navigator.xr) {
            __classPrivateFieldSet(this, _WilsonGL_enteringXR, false, "f");
            return false;
        }
        let session;
        try {
            // This has to happen before any other await, since requestSession consumes the
            // transient user activation from the click that got us here, and that activation
            // expires on a timer: awaiting a support check first can let it lapse and make this
            // throw a SecurityError even though the headset is perfectly available.
            session = await navigator.xr.requestSession(XR_MODE, {
                requiredFeatures: __classPrivateFieldGet(this, _WilsonGL_xrRequiredFeatures, "f"),
                optionalFeatures: __classPrivateFieldGet(this, _WilsonGL_xrOptionalFeatures, "f"),
            });
        }
        catch (ex) {
            if (this.verbose) {
                console.error(`[Wilson] Couldn't create XR session: ${ex}`);
            }
            // The request may have failed because support changed since the last check, so this
            // resyncs #xrIsSupportedNow and the button's visibility with reality.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_checkXRSupport).call(this);
            __classPrivateFieldSet(this, _WilsonGL_enteringXR, false, "f");
            return false;
        }
        try {
            // Initializes the framebuffer (both eyes, side-by-side).
            const baseLayer = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createXRBaseLayer).call(this, session);
            // The framebuffer has no depth attachment and the shader reconstructs rays from
            // the projection matrix's FOV terms, so the session's depth planes are left at
            // their defaults; nothing here would read the entries they change.
            session.updateRenderState({ baseLayer });
            const refSpace = await session.requestReferenceSpace(REFERENCE_SPACE);
            __classPrivateFieldSet(this, _WilsonGL_xrData, { session, refSpace, baseLayer }, "f");
            // The frame loop owns the warp from here on, and a canvas preview left applied would
            // warp draws in onFrameStart.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, 0, 0, 0);
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_applyXRTargetFrameRate).call(this);
            session.addEventListener("visibilitychange", () => {
                __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onVisibilityChange(session.visibilityState);
            });
            session.addEventListener("inputsourceschange", __classPrivateFieldGet(this, _WilsonGL_onXRInputSourcesChange, "f"));
            session.addEventListener("end", __classPrivateFieldGet(this, _WilsonGL_onXREnd, "f"));
            session.requestAnimationFrame(__classPrivateFieldGet(this, _WilsonGL_onXRFrame, "f"));
            __classPrivateFieldSet(this, _WilsonGL_enteringXR, false, "f");
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onEnter();
            this.animationFrameLoopPaused = true;
            // Controllers that were already connected when the session started don't necessarily
            // arrive via inputsourceschange, and this populates xrControllers before enterXR
            // resolves. After onEnter, so that a session is never reported as having controllers
            // before it's reported as having started.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_syncXRControllers).call(this);
            return true;
        }
        catch (ex) {
            if (this.verbose) {
                console.error(`[Wilson] Couldn't enter XR: ${ex}`);
            }
            __classPrivateFieldSet(this, _WilsonGL_xrData, undefined, "f");
            __classPrivateFieldSet(this, _WilsonGL_enteringXR, false, "f");
            await session.end().catch(() => { });
            return false;
        }
    }
    async exitXR() {
        if (!__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
            return;
        }
        await __classPrivateFieldGet(this, _WilsonGL_xrData, "f").session.end();
    }
    destroy() {
        var _c;
        super.destroy();
        __classPrivateFieldSet(this, _WilsonGL_destroyedGPU, true, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_destroyGpuTiming).call(this);
        for (const id of Object.keys(__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f"))) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_discardPendingShader).call(this, id);
        }
        __classPrivateFieldSet(this, _WilsonGL_pendingUniforms, {}, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_clearXRFunctions).call(this);
        this.exitXR().catch(() => { });
        __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").clear();
        __classPrivateFieldSet(this, _WilsonGL_xrControllerList, [], "f");
        (_c = navigator.xr) === null || _c === void 0 ? void 0 : _c.removeEventListener("devicechange", __classPrivateFieldGet(this, _WilsonGL_onDeviceChange, "f"));
        window.removeEventListener("focus", __classPrivateFieldGet(this, _WilsonGL_onPageFocus, "f"));
        document.removeEventListener("visibilitychange", __classPrivateFieldGet(this, _WilsonGL_onPageFocus, "f"));
        // Delete all textures.
        for (const id in __classPrivateFieldGet(this, _WilsonGL_textures, "f")) {
            this.gl.deleteTexture(__classPrivateFieldGet(this, _WilsonGL_textures, "f")[id].texture);
        }
        __classPrivateFieldSet(this, _WilsonGL_textures, {}, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTargets).call(this);
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteCanvasFoveationTarget).call(this);
        if (__classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f")) {
            this.gl.deleteProgram(__classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f").program);
            this.gl.deleteShader(__classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f").vertexShader);
            this.gl.deleteShader(__classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f").fragShader);
        }
        __classPrivateFieldSet(this, _WilsonGL_xrFoveationResolve, undefined, "f");
        // Delete all framebuffers.
        for (const id in __classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")) {
            this.gl.deleteFramebuffer(__classPrivateFieldGet(this, _WilsonGL_framebuffers, "f")[id]);
        }
        __classPrivateFieldSet(this, _WilsonGL_framebuffers, {}, "f");
        // Delete all shader programs (this also detaches shaders).
        for (const id in __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")) {
            this.gl.deleteProgram(__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id]);
        }
        __classPrivateFieldSet(this, _WilsonGL_shaderPrograms, {}, "f");
        __classPrivateFieldSet(this, _WilsonGL_shaderProgramSources, {}, "f");
        __classPrivateFieldSet(this, _WilsonGL_currentProgram, null, "f");
        // Delete all buffers.
        for (const buffer of __classPrivateFieldGet(this, _WilsonGL_positionBuffers, "f")) {
            this.gl.deleteBuffer(buffer);
        }
        __classPrivateFieldSet(this, _WilsonGL_positionBuffers, [], "f");
        // Delete all shaders.
        for (const shader of __classPrivateFieldGet(this, _WilsonGL_shaders, "f")) {
            this.gl.deleteShader(shader);
        }
        __classPrivateFieldSet(this, _WilsonGL_shaders, [], "f");
        // Clear uniform references.
        __classPrivateFieldSet(this, _WilsonGL_uniforms, {}, "f");
        __classPrivateFieldSet(this, _WilsonGL_tileUniforms, {}, "f");
        __classPrivateFieldSet(this, _WilsonGL_foveaUniforms, {}, "f");
        // Lose the WebGL context to free up the context slot.
        const loseContext = this.gl.getExtension("WEBGL_lose_context");
        if (loseContext) {
            loseContext.loseContext();
        }
    }
}
_b = WilsonGL, _WilsonGL_useWebGL2 = new WeakMap(), _WilsonGL_shaderPrograms = new WeakMap(), _WilsonGL_shaderProgramSources = new WeakMap(), _WilsonGL_destroyedGPU = new WeakMap(), _WilsonGL_uniforms = new WeakMap(), _WilsonGL_tileUniforms = new WeakMap(), _WilsonGL_foveaUniforms = new WeakMap(), _WilsonGL_positionAttribute = new WeakMap(), _WilsonGL_useXRButton = new WeakMap(), _WilsonGL_xrButtonIconPath = new WeakMap(), _WilsonGL_xrButton = new WeakMap(), _WilsonGL_xrButtonImg = new WeakMap(), _WilsonGL_xrButtonText = new WeakMap(), _WilsonGL_xrIsSupportedNow = new WeakMap(), _WilsonGL_renderXRFrame = new WeakMap(), _WilsonGL_xrData = new WeakMap(), _WilsonGL_xrRequiredFeatures = new WeakMap(), _WilsonGL_xrOptionalFeatures = new WeakMap(), _WilsonGL_xrFramebufferScale = new WeakMap(), _WilsonGL_xrTargetFrameRate = new WeakMap(), _WilsonGL_lastXRTime = new WeakMap(), _WilsonGL_enteringXR = new WeakMap(), _WilsonGL_xrFoveation = new WeakMap(), _WilsonGL_xrFoveationResolution = new WeakMap(), _WilsonGL_xrFoveationTargets = new WeakMap(), _WilsonGL_xrFoveationResolve = new WeakMap(), _WilsonGL_xrEyeTarget = new WeakMap(), _WilsonGL_xrFoveaCenter = new WeakMap(), _WilsonGL_xrFoveaStrength = new WeakMap(), _WilsonGL_debugFoveationOnCanvas = new WeakMap(), _WilsonGL_debugFoveationCenter = new WeakMap(), _WilsonGL_canvasFoveationTarget = new WeakMap(), _WilsonGL_xrCallbacks = new WeakMap(), _WilsonGL_xrControllerData = new WeakMap(), _WilsonGL_xrControllerList = new WeakMap(), _WilsonGL_xrViewport = new WeakMap(), _WilsonGL_lastReportedXRAvailability = new WeakMap(), _WilsonGL_onDeviceChange = new WeakMap(), _WilsonGL_onPageFocus = new WeakMap(), _WilsonGL_drawFrameRequestedWhilePending = new WeakMap(), _WilsonGL_warnedAboutMissingPrograms = new WeakMap(), _WilsonGL_numShaders = new WeakMap(), _WilsonGL_currentShaderId = new WeakMap(), _WilsonGL_currentProgram = new WeakMap(), _WilsonGL_parallelCompileSupported = new WeakMap(), _WilsonGL_pendingShaders = new WeakMap(), _WilsonGL_pendingUniforms = new WeakMap(), _WilsonGL_pollPendingShadersScheduled = new WeakMap(), _WilsonGL_gpuTimerExtension = new WeakMap(), _WilsonGL_gpuTimerUsesWebGL2Api = new WeakMap(), _WilsonGL_gpuTimerPool = new WeakMap(), _WilsonGL_gpuTimerPending = new WeakMap(), _WilsonGL_gpuTimerActive = new WeakMap(), _WilsonGL_gpuTimerDepth = new WeakMap(), _WilsonGL_lastGpuFrameTime = new WeakMap(), _WilsonGL_averageGpuFrameTime = new WeakMap(), _WilsonGL_maxPendingGpuTimers = new WeakMap(), _WilsonGL_framebuffers = new WeakMap(), _WilsonGL_textures = new WeakMap(), _WilsonGL_currentFramebufferId = new WeakMap(), _WilsonGL_currentTextureId = new WeakMap(), _WilsonGL_positionBuffers = new WeakMap(), _WilsonGL_shaders = new WeakMap(), _WilsonGL_highResRenderQueue = new WeakMap(), _WilsonGL_onXRFrame = new WeakMap(), _WilsonGL_onXRInputSourcesChange = new WeakMap(), _WilsonGL_onXREnd = new WeakMap(), _WilsonGL_instances = new WeakSet(), _WilsonGL_createXRBaseLayer = function _WilsonGL_createXRBaseLayer(session) {
    const baseLayer = new XRWebGLLayer(session, this.gl, {
        ...XR_LAYER_OPTIONS,
        // Headsets can run in a low-res mode by default for headroom, so the native factor
        // ensures we're rendering all the pixels available, and the applet's own factor
        // scales down from there.
        framebufferScaleFactor: XRWebGLLayer.getNativeFramebufferScaleFactor(session)
            * __classPrivateFieldGet(this, _WilsonGL_xrFramebufferScale, "f")
    });
    // Wilson does its own foveation, so the runtime's is turned off rather than left at a
    // default that varies by browser and would stack with it. It's a property of the layer,
    // so every replacement needs it too.
    baseLayer.fixedFoveation = 0;
    return baseLayer;
}, _WilsonGL_logShaderSource = function _WilsonGL_logShaderSource(source, infoLog) {
    const match = infoLog.match(/\b0:(\d+)/);
    if (!match) {
        console.log(source);
        return;
    }
    const errorLine = parseInt(match[1]);
    const lines = source.split("\n");
    const numContextLines = 4;
    const start = Math.max(0, errorLine - numContextLines - 1);
    const end = Math.min(lines.length, errorLine + numContextLines);
    const normalStyle = "";
    const errorStyle = "color: red; font-weight: bold";
    const parts = [];
    const styles = [];
    for (let i = start; i < end; i++) {
        const lineNum = String(i + 1).padStart(4);
        parts.push(`%c${lineNum} | ${lines[i]}`);
        styles.push(i + 1 === errorLine ? errorStyle : normalStyle);
    }
    console.log(parts.join("\n"), ...styles);
}, _WilsonGL_initXR = function _WilsonGL_initXR(options) {
    var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v;
    __classPrivateFieldSet(this, _WilsonGL_useXRButton, (_c = options === null || options === void 0 ? void 0 : options.useButton) !== null && _c !== void 0 ? _c : false, "f");
    __classPrivateFieldSet(this, _WilsonGL_xrButtonIconPath, (options === null || options === void 0 ? void 0 : options.useButton) ? options.buttonIconPath : undefined, "f");
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_initXRButton).call(this);
    (_d = navigator.xr) === null || _d === void 0 ? void 0 : _d.addEventListener("devicechange", __classPrivateFieldGet(this, _WilsonGL_onDeviceChange, "f"));
    // Chrome on Windows doesn't reliably fire devicechange when an OpenXR runtime starts
    // after the page has already checked, so a headset connected mid-session never shows
    // the button. Re-checking when the tab regains focus covers the usual flow of leaving
    // to connect the headset and coming back.
    window.addEventListener("focus", __classPrivateFieldGet(this, _WilsonGL_onPageFocus, "f"));
    document.addEventListener("visibilitychange", __classPrivateFieldGet(this, _WilsonGL_onPageFocus, "f"));
    __classPrivateFieldSet(this, _WilsonGL_renderXRFrame, (_e = options === null || options === void 0 ? void 0 : options.renderFrame) !== null && _e !== void 0 ? _e : (() => { }), "f");
    __classPrivateFieldSet(this, _WilsonGL_xrCallbacks, {
        onEnter: (_f = options === null || options === void 0 ? void 0 : options.onEnter) !== null && _f !== void 0 ? _f : (() => { }),
        onExit: (_g = options === null || options === void 0 ? void 0 : options.onExit) !== null && _g !== void 0 ? _g : (() => { }),
        onFrameStart: (_h = options === null || options === void 0 ? void 0 : options.onFrameStart) !== null && _h !== void 0 ? _h : (() => { }),
        onAvailabilityChange: (_j = options === null || options === void 0 ? void 0 : options.onAvailabilityChange) !== null && _j !== void 0 ? _j : (() => { }),
        onVisibilityChange: (_k = options === null || options === void 0 ? void 0 : options.onVisibilityChange) !== null && _k !== void 0 ? _k : (() => { }),
        onControllerConnect: (_l = options === null || options === void 0 ? void 0 : options.onControllerConnect) !== null && _l !== void 0 ? _l : (() => { }),
        onControllerDisconnect: (_m = options === null || options === void 0 ? void 0 : options.onControllerDisconnect) !== null && _m !== void 0 ? _m : (() => { }),
        onButtonDown: (_o = options === null || options === void 0 ? void 0 : options.onButtonDown) !== null && _o !== void 0 ? _o : (() => { }),
        onButtonUp: (_p = options === null || options === void 0 ? void 0 : options.onButtonUp) !== null && _p !== void 0 ? _p : (() => { })
    }, "f");
    // Deliberately after the callbacks are in place: the first check reports its result, and
    // an applet that passed onAvailabilityChange should hear about it.
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_checkXRSupport).call(this);
    __classPrivateFieldSet(this, _WilsonGL_xrRequiredFeatures, (_q = options === null || options === void 0 ? void 0 : options.requiredFeatures) !== null && _q !== void 0 ? _q : [], "f");
    __classPrivateFieldSet(this, _WilsonGL_xrOptionalFeatures, (_r = options === null || options === void 0 ? void 0 : options.optionalFeatures) !== null && _r !== void 0 ? _r : [], "f");
    __classPrivateFieldSet(this, _WilsonGL_xrFramebufferScale, (_s = options === null || options === void 0 ? void 0 : options.framebufferScale) !== null && _s !== void 0 ? _s : 1, "f");
    this.xrFoveation = (_t = options === null || options === void 0 ? void 0 : options.foveation) !== null && _t !== void 0 ? _t : 0;
    this.xrFoveationResolution = (_u = options === null || options === void 0 ? void 0 : options.foveationResolution) !== null && _u !== void 0 ? _u : 1;
    this.debugFoveationOnCanvas = (_v = options === null || options === void 0 ? void 0 : options.debugFoveationOnCanvas) !== null && _v !== void 0 ? _v : false;
    __classPrivateFieldSet(this, _WilsonGL_xrTargetFrameRate, options === null || options === void 0 ? void 0 : options.targetFrameRate, "f");
}, _WilsonGL_checkXRSupport = function _WilsonGL_checkXRSupport() {
    __classPrivateFieldSet(this, _WilsonGL_xrIsSupportedNow, null, "f");
    (navigator.xr
        ? navigator.xr.isSessionSupported(XR_MODE)
        : Promise.resolve(false))
        .catch(() => false)
        .then(supported => {
        __classPrivateFieldSet(this, _WilsonGL_xrIsSupportedNow, supported, "f");
        if (__classPrivateFieldGet(this, _WilsonGL_xrButton, "f")) {
            __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").style.display = supported ? "flex" : "none";
        }
        // Rechecks happen on every devicechange and every time the page regains focus, so
        // most of them find exactly what the last one did; only actual changes are worth
        // reporting. The first check always is one, since availability starts unknown.
        if (supported !== __classPrivateFieldGet(this, _WilsonGL_lastReportedXRAvailability, "f")) {
            __classPrivateFieldSet(this, _WilsonGL_lastReportedXRAvailability, supported, "f");
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onAvailabilityChange(supported);
        }
    });
}, _WilsonGL_setXRButtonLoading = function _WilsonGL_setXRButtonLoading(loading) {
    if (!__classPrivateFieldGet(this, _WilsonGL_xrButton, "f") || !__classPrivateFieldGet(this, _WilsonGL_xrButtonImg, "f")) {
        return;
    }
    if (__classPrivateFieldGet(this, _WilsonGL_xrButtonText, "f")) {
        __classPrivateFieldGet(this, _WilsonGL_xrButtonText, "f").textContent = loading ? "Loading..." : "Enter VR";
    }
    __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").classList.toggle("WILSON_xr-button-loading", loading);
}, _WilsonGL_initXRButton = function _WilsonGL_initXRButton() {
    if (__classPrivateFieldGet(this, _WilsonGL_useXRButton, "f")) {
        __classPrivateFieldSet(this, _WilsonGL_xrButton, document.createElement("div"), "f");
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").classList.add("WILSON_xr-button");
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").classList.add("WILSON_button");
        // If #xrIsSupportedNow is a boolean already, this will correctly set the style.
        // If it's still null, it will keep it hidden until #checkXRSupport finishes.
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").style.display = __classPrivateFieldGet(this, _WilsonGL_xrIsSupportedNow, "f") ? "flex" : "none";
        this.buttonContainer.appendChild(__classPrivateFieldGet(this, _WilsonGL_xrButton, "f"));
        const img = document.createElement("img");
        img.src = __classPrivateFieldGet(this, _WilsonGL_xrButtonIconPath, "f");
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").appendChild(img);
        __classPrivateFieldSet(this, _WilsonGL_xrButtonImg, img, "f");
        const text = document.createElement("div");
        text.classList.add("WILSON_button-text");
        text.textContent = "Enter VR";
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").appendChild(text);
        __classPrivateFieldSet(this, _WilsonGL_xrButtonText, text, "f");
        this.addFullscreenViewTransitionElement({
            element: __classPrivateFieldGet(this, _WilsonGL_xrButton, "f"),
            hideInFullscreen: true,
        });
        __classPrivateFieldGet(this, _WilsonGL_xrButton, "f").addEventListener("click", async () => {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setXRButtonLoading).call(this, true);
            // Resolves once the session is running, or immediately on any failure, so the
            // icon never stays spinning after a cancelled or rejected launch.
            const result = await this.enterXR();
            if (!result) {
                window.alert("Failed to enter VR. Try reconnecting your headset and restarting your browser.");
            }
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setXRButtonLoading).call(this, false);
        });
    }
}, _WilsonGL_injectFoveation = function _WilsonGL_injectFoveation(source) {
    const mainMatch = FOVEATION_MAIN.exec(source);
    if (!FOVEATION_UV_DECLARATION.test(source) || !mainMatch) {
        return source;
    }
    const mainEnd = mainMatch.index + mainMatch[0].length;
    // Main first, since splicing in the declarations would move it.
    const withMain = source.slice(0, mainEnd) + FOVEATION_FRAGMENT_MAIN + source.slice(mainEnd);
    return withMain.replace(FOVEATION_UV_DECLARATION, FOVEATION_FRAGMENT_DECLARATIONS);
}, _WilsonGL_numPendingShaders_get = function _WilsonGL_numPendingShaders_get() { return Object.keys(__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")).length; }, _WilsonGL_shaderReadyNow = function _WilsonGL_shaderReadyNow(id = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")) {
    return __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id] !== undefined && __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id] === undefined;
}, _WilsonGL_schedulePollPendingShaders = function _WilsonGL_schedulePollPendingShaders() {
    if (__classPrivateFieldGet(this, _WilsonGL_pollPendingShadersScheduled, "f") || __classPrivateFieldGet(this, _WilsonGL_instances, "a", _WilsonGL_numPendingShaders_get) === 0) {
        return;
    }
    __classPrivateFieldSet(this, _WilsonGL_pollPendingShadersScheduled, true, "f");
    // requestAnimationFrame keeps the check in step with rendering, but it never fires on
    // a hidden tab, and compilation still has to finish there -- whenShaderReady() is what
    // readHighResPixels() waits on, and that runs happily in the background. So a timer
    // races the frame callback and whichever arrives first does the work.
    let alreadyRan = false;
    const run = () => {
        if (alreadyRan) {
            return;
        }
        alreadyRan = true;
        __classPrivateFieldSet(this, _WilsonGL_pollPendingShadersScheduled, false, "f");
        if (__classPrivateFieldGet(this, _WilsonGL_destroyedGPU, "f")) {
            return;
        }
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_pollPendingShaders).call(this);
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_schedulePollPendingShaders).call(this);
    };
    requestAnimationFrame(run);
    setTimeout(run, 16);
}, _WilsonGL_pollPendingShaders = function _WilsonGL_pollPendingShaders() {
    for (const id of Object.keys(__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f"))) {
        const pending = __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
        if (!__classPrivateFieldGet(this, _WilsonGL_parallelCompileSupported, "f")
            || this.gl.getProgramParameter(pending.program, COMPLETION_STATUS_KHR)) {
            // One shader failing to compile must not stop the others from finalizing, so
            // the error is rethrown out of band: still an uncaught error in the console,
            // but not one that unwinds the sweep and kills the polling loop with it.
            try {
                __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_finalizeShader).call(this, id);
            }
            catch (error) {
                setTimeout(() => { throw error; });
            }
        }
    }
}, _WilsonGL_discardPendingShader = function _WilsonGL_discardPendingShader(id) {
    const pending = __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
    if (!pending) {
        return;
    }
    delete __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
    this.gl.deleteShader(pending.vertexShader);
    this.gl.deleteShader(pending.fragShader);
    this.gl.deleteProgram(pending.program);
    const error = new ShaderSupersededError(`[Wilson] Shader with id ${id} was replaced before it finished loading.`);
    for (const { reject } of pending.callbacks) {
        reject(error);
    }
}, _WilsonGL_finalizeShader = function _WilsonGL_finalizeShader(id) {
    var _c, _d, _e;
    const pending = __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
    if (!pending) {
        return;
    }
    const { program, vertexShader, fragShader, vertexShaderSource, source: shader, uniforms, callbacks, previousShaderId } = pending;
    delete __classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[id];
    const fail = (message) => {
        this.gl.deleteShader(vertexShader);
        this.gl.deleteShader(fragShader);
        this.gl.deleteProgram(program);
        delete __classPrivateFieldGet(this, _WilsonGL_pendingUniforms, "f")[id];
        // Don't leave a broken shader selected -- go back to whatever was current before.
        if (__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f") === id && previousShaderId !== id) {
            this.useShader(previousShaderId);
        }
        const error = new Error(message);
        for (const { reject } of callbacks) {
            reject(error);
        }
        // Callers that never asked for the promise still need to hear about this.
        if (callbacks.length === 0) {
            throw error;
        }
        return error;
    };
    if (!this.gl.getShaderParameter(vertexShader, this.gl.COMPILE_STATUS)) {
        const infoLog = (_c = this.gl.getShaderInfoLog(vertexShader)) !== null && _c !== void 0 ? _c : "";
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_logShaderSource).call(this, vertexShaderSource, infoLog);
        console.groupCollapsed(`[Wilson] Full non-compiled vertex shader source:`);
        console.log(shader);
        console.groupEnd();
        fail(`[Wilson] Couldn't compile vertex shader with id ${id}. ${infoLog}`);
        return;
    }
    if (!this.gl.getShaderParameter(fragShader, this.gl.COMPILE_STATUS)) {
        const infoLog = (_d = this.gl.getShaderInfoLog(fragShader)) !== null && _d !== void 0 ? _d : "";
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_logShaderSource).call(this, shader, infoLog);
        console.groupCollapsed(`[Wilson] Full non-compiled fragment shader source:`);
        console.log(shader);
        console.groupEnd();
        fail(`[Wilson] Couldn't compile fragment shader with id ${id}. ${infoLog}`);
        return;
    }
    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
        fail(`[Wilson] Couldn't link shader program with id ${id}: ${this.gl.getProgramInfoLog(program)}`);
        return;
    }
    const positionAttribute = this.gl.getAttribLocation(program, "position");
    if (positionAttribute === -1) {
        console.groupCollapsed(`[Wilson] Full non-compiled fragment shader source:`);
        console.log(shader);
        console.groupEnd();
        fail(`[Wilson] Couldn't get position attribute for shader with id ${id}.`);
        return;
    }
    // The program is good, so it can replace whatever was under this id before. Reloading
    // a shader keeps drawing the old one right up to this point.
    const oldProgram = __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id];
    if (oldProgram) {
        if (__classPrivateFieldGet(this, _WilsonGL_currentProgram, "f") === oldProgram) {
            __classPrivateFieldSet(this, _WilsonGL_currentProgram, null, "f");
        }
        this.gl.deleteProgram(oldProgram);
    }
    __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id] = program;
    __classPrivateFieldGet(this, _WilsonGL_shaders, "f").push(vertexShader, fragShader);
    // A fixed shader that fails again deserves to be reported again.
    __classPrivateFieldGet(this, _WilsonGL_warnedAboutMissingPrograms, "f").delete(id);
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, program);
    // Uniforms start out as zero, which would collapse uv to a single point, so the
    // identity window has to be uploaded before this program can draw anything at all.
    __classPrivateFieldGet(this, _WilsonGL_tileUniforms, "f")[id] = {
        scale: this.gl.getUniformLocation(program, "wilsonUvScale"),
        center: this.gl.getUniformLocation(program, "wilsonUvCenter"),
    };
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setTileWindowForProgram).call(this, id, 1, 1, 0, 0);
    __classPrivateFieldGet(this, _WilsonGL_foveaUniforms, "f")[id] = {
        center: this.gl.getUniformLocation(program, "wilsonFoveaCenter"),
        strength: this.gl.getUniformLocation(program, "wilsonFoveaStrength"),
    };
    // A shader can finish compiling in the middle of a foveated eye, and it has to draw
    // with the same warp as everything else in it.
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveationForProgram).call(this, id);
    __classPrivateFieldSet(this, _WilsonGL_positionAttribute, positionAttribute, "f");
    const positionBuffer = this.gl.createBuffer();
    if (!positionBuffer) {
        throw new Error(`[Wilson] Couldn't create position buffer with id ${id}.`);
    }
    __classPrivateFieldGet(this, _WilsonGL_positionBuffers, "f").push(positionBuffer);
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, positionBuffer);
    const quad = [
        -1, -1, 0,
        -1, 1, 0,
        1, -1, 0,
        1, 1, 0
    ];
    this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(quad), this.gl.STATIC_DRAW);
    this.gl.enableVertexAttribArray(positionAttribute);
    this.gl.vertexAttribPointer(positionAttribute, 3, this.gl.FLOAT, false, 0, 0);
    // Finalizing can land in the middle of an XR frame, since drawFrame() polls. Resetting
    // to the canvas viewport there would render the eye into the wrong part of the layer.
    if (__classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f")) {
        this.gl.viewport(0, 0, __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f").width, __classPrivateFieldGet(this, _WilsonGL_xrEyeTarget, "f").height);
    }
    else if (__classPrivateFieldGet(this, _WilsonGL_xrViewport, "f")) {
        const { x, y, width, height } = __classPrivateFieldGet(this, _WilsonGL_xrViewport, "f");
        this.gl.viewport(x, y, width, height);
    }
    else {
        this.gl.viewport(0, 0, this.canvasWidth, this.canvasHeight);
    }
    // Initialize the uniforms. Anything set while the shader was pending was buffered
    // rather than uploaded, and those values win over the initializers.
    __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[id] = {};
    const bufferedUniforms = (_e = __classPrivateFieldGet(this, _WilsonGL_pendingUniforms, "f")[id]) !== null && _e !== void 0 ? _e : {};
    delete __classPrivateFieldGet(this, _WilsonGL_pendingUniforms, "f")[id];
    const allUniforms = { ...uniforms, ...bufferedUniforms };
    for (const [name, value] of Object.entries(allUniforms)) {
        const location = this.gl.getUniformLocation(program, name);
        if (location === null) {
            if (this.verbose) {
                console.warn(`[Wilson] Couldn't get uniform location for ${name} in shader with id ${id}. Check that it is used in the shader (so that it is not compiled away).`);
            }
            continue;
        }
        // Match strings like "uniform int foo;" to "int".
        const match = shader.match(new RegExp(`uniform\\s+(\\S+?)\\s+${name}(\\[\\d+\\])?\\s*;`));
        if (!match) {
            console.groupCollapsed(`[Wilson] Full non-compiled fragment shader source:`);
            console.log(shader);
            console.groupEnd();
            throw new Error(`[Wilson] Couldn't find uniform ${name} in shader with id ${id}.`);
        }
        const type = match[1].trim() + (match[2] ? "Array" : "");
        if (!(type in uniformFunctions)) {
            console.groupCollapsed(`[Wilson] Full non-compiled fragment shader source:`);
            console.log(shader);
            console.groupEnd();
            throw new Error(`[Wilson] Invalid uniform type ${type} for uniform ${name} in shader with id ${id}.`);
        }
        __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[id][name] = { location, type: type };
        this.setUniforms({ [name]: value }, id);
    }
    // Make sure the program bound at the end is the one the caller expects, which is not
    // necessarily this one -- it was loaded with use: false, or several shaders were in
    // flight at once and a later one is the current shader.
    if (__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]);
    }
    for (const { resolve } of callbacks) {
        resolve();
    }
    // Replay a draw that was dropped while this shader was compiling, so callers that
    // draw on demand rather than every frame don't need to know any of this happened.
    if (__classPrivateFieldGet(this, _WilsonGL_drawFrameRequestedWhilePending, "f") && !__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")]) {
        __classPrivateFieldSet(this, _WilsonGL_drawFrameRequestedWhilePending, false, "f");
        this.drawFrame();
    }
}, _WilsonGL_initGpuTiming = function _WilsonGL_initGpuTiming(useGpuTiming) {
    this.useGpuTiming = useGpuTiming;
    // The WebGL2 extension reuses the core query entry points; the WebGL1 one brings its
    // own. Everything else about them is the same.
    if (this.gl instanceof WebGL2RenderingContext) {
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerExtension, this.gl.getExtension("EXT_disjoint_timer_query_webgl2"), "f");
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerUsesWebGL2Api, __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f") !== null, "f");
    }
    if (!__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f")) {
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerExtension, this.gl.getExtension("EXT_disjoint_timer_query"), "f");
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerUsesWebGL2Api, false, "f");
    }
    if (!__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f") && useGpuTiming && this.verbose) {
        console.warn("[Wilson] GPU timing was requested, but no timer query extension is available. Browsers often withhold it for fingerprinting reasons.");
    }
}, _WilsonGL_createGpuTimerQuery = function _WilsonGL_createGpuTimerQuery() {
    return __classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")
        ? this.gl.createQuery()
        : __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").createQueryEXT();
}, _WilsonGL_deleteGpuTimerQuery = function _WilsonGL_deleteGpuTimerQuery(query) {
    if (__classPrivateFieldGet(this, _WilsonGL_gpuTimerUsesWebGL2Api, "f")) {
        this.gl.deleteQuery(query);
    }
    else {
        __classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f").deleteQueryEXT(query);
    }
}, _WilsonGL_destroyGpuTiming = function _WilsonGL_destroyGpuTiming() {
    if (!__classPrivateFieldGet(this, _WilsonGL_gpuTimerExtension, "f")) {
        return;
    }
    // Leaving a query open would keep it alive past the delete.
    if (__classPrivateFieldGet(this, _WilsonGL_gpuTimerActive, "f")) {
        __classPrivateFieldSet(this, _WilsonGL_gpuTimerDepth, 1, "f");
        this.endGpuTimer();
    }
    for (const query of [...__classPrivateFieldGet(this, _WilsonGL_gpuTimerPool, "f"), ...__classPrivateFieldGet(this, _WilsonGL_gpuTimerPending, "f")]) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteGpuTimerQuery).call(this, query);
    }
    __classPrivateFieldSet(this, _WilsonGL_gpuTimerPool, [], "f");
    __classPrivateFieldSet(this, _WilsonGL_gpuTimerPending, [], "f");
    __classPrivateFieldSet(this, _WilsonGL_gpuTimerActive, null, "f");
    __classPrivateFieldSet(this, _WilsonGL_gpuTimerExtension, null, "f");
}, _WilsonGL_restoreCurrentProgram = function _WilsonGL_restoreCurrentProgram() {
    const program = __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[__classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f")];
    if (program) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, program);
    }
}, _WilsonGL_useProgram = function _WilsonGL_useProgram(program) {
    if (!program || program === __classPrivateFieldGet(this, _WilsonGL_currentProgram, "f")) {
        return;
    }
    __classPrivateFieldSet(this, _WilsonGL_currentProgram, program, "f");
    this.gl.useProgram(program);
}, _WilsonGL_setTileWindowForProgram = function _WilsonGL_setTileWindowForProgram(id, scaleX, scaleY, centerX, centerY) {
    const locations = __classPrivateFieldGet(this, _WilsonGL_tileUniforms, "f")[id];
    if (!locations) {
        return;
    }
    if (locations.scale) {
        this.gl.uniform2f(locations.scale, scaleX, scaleY);
    }
    if (locations.center) {
        this.gl.uniform2f(locations.center, centerX, centerY);
    }
}, _WilsonGL_setTileWindow = function _WilsonGL_setTileWindow(scaleX, scaleY, centerX, centerY) {
    for (const id of Object.keys(__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f"))) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id]);
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setTileWindowForProgram).call(this, id, scaleX, scaleY, centerX, centerY);
    }
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_restoreCurrentProgram).call(this);
}, _WilsonGL_setFoveationForProgram = function _WilsonGL_setFoveationForProgram(id) {
    const locations = __classPrivateFieldGet(this, _WilsonGL_foveaUniforms, "f")[id];
    if (!locations) {
        return;
    }
    if (locations.center) {
        this.gl.uniform2f(locations.center, __classPrivateFieldGet(this, _WilsonGL_xrFoveaCenter, "f")[0], __classPrivateFieldGet(this, _WilsonGL_xrFoveaCenter, "f")[1]);
    }
    if (locations.strength) {
        this.gl.uniform1f(locations.strength, __classPrivateFieldGet(this, _WilsonGL_xrFoveaStrength, "f"));
    }
}, _WilsonGL_setFoveation = function _WilsonGL_setFoveation(centerX, centerY, strength) {
    __classPrivateFieldSet(this, _WilsonGL_xrFoveaCenter, [centerX, centerY], "f");
    __classPrivateFieldSet(this, _WilsonGL_xrFoveaStrength, strength, "f");
    for (const id of Object.keys(__classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f"))) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[id]);
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveationForProgram).call(this, id);
    }
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_restoreCurrentProgram).call(this);
}, _WilsonGL_getFoveationResolve = function _WilsonGL_getFoveationResolve() {
    var _c, _d, _e;
    if (__classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f") !== undefined) {
        return __classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f");
    }
    // Nothing has finished compiling yet, so there's no attribute layout to match and nothing
    // to draw anyway. Not cached, since this resolves itself.
    if (__classPrivateFieldGet(this, _WilsonGL_positionAttribute, "f") === null) {
        return null;
    }
    const vertexShader = this.gl.createShader(this.gl.VERTEX_SHADER);
    const fragShader = this.gl.createShader(this.gl.FRAGMENT_SHADER);
    const program = this.gl.createProgram();
    const fail = (message) => {
        console.error(`[Wilson] Couldn't build the foveation resolve program, so foveation is disabled. ${message}`);
        this.gl.deleteShader(vertexShader);
        this.gl.deleteShader(fragShader);
        this.gl.deleteProgram(program);
        __classPrivateFieldSet(this, _WilsonGL_xrFoveationResolve, null, "f");
        return null;
    };
    if (!vertexShader || !fragShader || !program) {
        return fail("Couldn't create its shaders.");
    }
    this.gl.shaderSource(vertexShader, __classPrivateFieldGet(_b, _b, "f", _WilsonGL_vertexShaderSource));
    this.gl.shaderSource(fragShader, FOVEATION_RESOLVE_SHADER);
    this.gl.compileShader(vertexShader);
    this.gl.compileShader(fragShader);
    this.gl.attachShader(program, vertexShader);
    this.gl.attachShader(program, fragShader);
    this.gl.bindAttribLocation(program, __classPrivateFieldGet(this, _WilsonGL_positionAttribute, "f"), "position");
    this.gl.linkProgram(program);
    // Blocks until the driver finishes, but it's one small program, built once per instance.
    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
        return fail(((_c = this.gl.getShaderInfoLog(vertexShader)) !== null && _c !== void 0 ? _c : "")
            + ((_d = this.gl.getShaderInfoLog(fragShader)) !== null && _d !== void 0 ? _d : "")
            + ((_e = this.gl.getProgramInfoLog(program)) !== null && _e !== void 0 ? _e : ""));
    }
    __classPrivateFieldSet(this, _WilsonGL_xrFoveationResolve, {
        program,
        vertexShader,
        fragShader,
        center: this.gl.getUniformLocation(program, "wilsonFoveaCenter"),
        strength: this.gl.getUniformLocation(program, "wilsonFoveaStrength"),
    }, "f");
    return __classPrivateFieldGet(this, _WilsonGL_xrFoveationResolve, "f");
}, _WilsonGL_sizeFoveationTarget = function _WilsonGL_sizeFoveationTarget(existing, viewportWidth, viewportHeight) {
    const k = __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f");
    const scale = __classPrivateFieldGet(this, _WilsonGL_xrFoveationResolution, "f") * k / Math.sinh(k);
    const width = Math.max(1, Math.round(viewportWidth * scale));
    const height = Math.max(1, Math.round(viewportHeight * scale));
    if (existing && existing.width === width && existing.height === height) {
        return existing;
    }
    if (existing) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTarget).call(this, existing);
    }
    const framebuffer = this.gl.createFramebuffer();
    const texture = this.gl.createTexture();
    if (!framebuffer || !texture) {
        throw new Error("[Wilson] Couldn't create a foveation target.");
    }
    this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
    this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, width, height, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, null);
    // Linear, since each pixel toward the edges covers several on screen, and point sampling
    // them would make the periphery blocky and shimmer as the head moves.
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE);
    this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE);
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, framebuffer);
    this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER, this.gl.COLOR_ATTACHMENT0, this.gl.TEXTURE_2D, texture, 0);
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_rebindCurrentTexture).call(this);
    return { framebuffer, texture, width, height };
}, _WilsonGL_deleteFoveationTarget = function _WilsonGL_deleteFoveationTarget(target) {
    this.gl.deleteFramebuffer(target.framebuffer);
    this.gl.deleteTexture(target.texture);
}, _WilsonGL_deleteFoveationTargets = function _WilsonGL_deleteFoveationTargets() {
    for (const target of __classPrivateFieldGet(this, _WilsonGL_xrFoveationTargets, "f")) {
        if (target) {
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTarget).call(this, target);
        }
    }
    __classPrivateFieldSet(this, _WilsonGL_xrFoveationTargets, [], "f");
    // Deleting a bound texture reverts the binding to null, so this has to be resynced,
    // though nothing should have been left bound.
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_rebindCurrentTexture).call(this);
}, _WilsonGL_deleteCanvasFoveationTarget = function _WilsonGL_deleteCanvasFoveationTarget() {
    if (__classPrivateFieldGet(this, _WilsonGL_canvasFoveationTarget, "f")) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteFoveationTarget).call(this, __classPrivateFieldGet(this, _WilsonGL_canvasFoveationTarget, "f"));
        __classPrivateFieldSet(this, _WilsonGL_canvasFoveationTarget, null, "f");
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_rebindCurrentTexture).call(this);
    }
}, _WilsonGL_applyCanvasFoveation = function _WilsonGL_applyCanvasFoveation() {
    if (__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
        return;
    }
    if (__classPrivateFieldGet(this, _WilsonGL_debugFoveationOnCanvas, "f") && __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f") > 0) {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, __classPrivateFieldGet(this, _WilsonGL_debugFoveationCenter, "f")[0], __classPrivateFieldGet(this, _WilsonGL_debugFoveationCenter, "f")[1], __classPrivateFieldGet(this, _WilsonGL_xrFoveation, "f"));
    }
    else {
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, 0, 0, 0);
        __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_deleteCanvasFoveationTarget).call(this);
    }
}, _WilsonGL_resolveFoveatedEye = function _WilsonGL_resolveFoveatedEye(resolve, target) {
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_useProgram).call(this, resolve.program);
    if (resolve.center) {
        this.gl.uniform2f(resolve.center, __classPrivateFieldGet(this, _WilsonGL_xrFoveaCenter, "f")[0], __classPrivateFieldGet(this, _WilsonGL_xrFoveaCenter, "f")[1]);
    }
    if (resolve.strength) {
        this.gl.uniform1f(resolve.strength, __classPrivateFieldGet(this, _WilsonGL_xrFoveaStrength, "f"));
    }
    this.gl.bindTexture(this.gl.TEXTURE_2D, target.texture);
    this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_rebindCurrentTexture).call(this);
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_restoreCurrentProgram).call(this);
}, _WilsonGL_rebindCurrentTexture = function _WilsonGL_rebindCurrentTexture() {
    var _c, _d;
    this.gl.bindTexture(this.gl.TEXTURE_2D, __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f") === null
        ? null
        : (_d = (_c = __classPrivateFieldGet(this, _WilsonGL_textures, "f")[__classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f")]) === null || _c === void 0 ? void 0 : _c.texture) !== null && _d !== void 0 ? _d : null);
}, _WilsonGL_queueHighResRender = function _WilsonGL_queueHighResRender(render) {
    // Runs on rejection too -- one caller's failure shouldn't strand everything behind it.
    const result = __classPrivateFieldGet(this, _WilsonGL_highResRenderQueue, "f").then(render, render);
    __classPrivateFieldSet(this, _WilsonGL_highResRenderQueue, result.catch(() => { }), "f");
    return result;
}, _WilsonGL_getHighResDimensions = function _WilsonGL_getHighResDimensions(resolution) {
    return {
        width: Math.round(Math.sqrt(resolution * resolution * this.canvasWidth / this.canvasHeight)),
        height: Math.round(Math.sqrt(resolution * resolution * this.canvasHeight / this.canvasWidth)),
    };
}, _WilsonGL_getHighResTileSize = function _WilsonGL_getHighResTileSize(tileSize) {
    const maxTileSize = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE);
    return Math.max(1, Math.min(tileSize !== null && tileSize !== void 0 ? tileSize : DEFAULT_HIGH_RES_TILE_SIZE, maxTileSize));
}, _WilsonGL_highResShadersReady = 
// A tile can only be drawn with a shader that's finished linking, and with a custom
// render callback there's no telling which ones those are.
//
// This runs before every tile, not just once at the start. drawFrame() quietly skips the
// draw when its shader is pending, which is harmless for a canvas that will redraw next
// frame but not here: the tile would go into the image undrawn. A reload landing partway
// through a render is exactly how that happens, and a render now spans many tasks, so
// there is plenty of room for one to land.
async function _WilsonGL_highResShadersReady(render, shaderId) {
    if (render) {
        await this.allShadersReady();
        return;
    }
    // Waiting on whatever is pending under this id can itself be superseded by another
    // reload, so this waits the whole sequence out rather than just the first one.
    while (__classPrivateFieldGet(this, _WilsonGL_pendingShaders, "f")[shaderId]) {
        try {
            await this.shaderReady(shaderId);
        }
        catch (ex) {
            if (!(ex instanceof ShaderSupersededError)) {
                throw ex;
            }
        }
    }
}, _WilsonGL_yieldToBrowser = function _WilsonGL_yieldToBrowser() {
    return new Promise(resolve => {
        const channel = new MessageChannel();
        channel.port1.addEventListener("message", () => {
            channel.port1.close();
            channel.port2.close();
            resolve();
        });
        channel.port1.start();
        channel.port2.postMessage(null);
    });
}, _WilsonGL_renderHighResTiles = async function _WilsonGL_renderHighResTiles({ width, height, tileSize, format, uniforms, render, onTile, }) {
    const previousFramebufferId = __classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f");
    const previousTextureId = __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f");
    const previousUseGpuTiming = this.useGpuTiming;
    // The render is spread over many tasks, so the app can call useShader() or reload a
    // shader in the middle of one. Pinning what was current when the render started is
    // what makes "it uses the current shader" mean anything: without it, half an image
    // can come out drawn with one program and half with another.
    const shaderId = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f");
    const previousShaderId = shaderId;
    // Identity rather than id, since a reload keeps the id and swaps the program.
    const pinnedProgram = __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[shaderId];
    let warnedAboutReload = false;
    // Tiles aren't frames, and letting them into the running average would make it
    // meaningless to anything reading it to pick a live resolution.
    this.useGpuTiming = false;
    // Every tile is drawn at this size, including the ones that hang off the right and top
    // edges when the image doesn't divide evenly -- those just have the part past the edge
    // thrown away instead of being drawn smaller. Keeping the size fixed is what lets a
    // multi-pass callback allocate its own framebuffers once and never think about the
    // edges: useFramebuffer() takes the viewport from the texture, so every pass of every
    // tile lines up with every other one for free.
    const tileWidth = Math.min(tileSize, width);
    const tileHeight = Math.min(tileSize, height);
    this.createFramebufferTexturePair({
        id: HIGH_RES_FRAMEBUFFER_ID,
        width: tileWidth,
        height: tileHeight,
        textureType: format,
    });
    try {
        tiles: for (let y = 0; y < height; y += tileHeight) {
            for (let x = 0; x < width; x += tileWidth) {
                // destroy() can land between tiles now that this yields, and every shader
                // and framebuffer the render was using is gone by the time it returns.
                if (__classPrivateFieldGet(this, _WilsonGL_destroyedGPU, "f")) {
                    break tiles;
                }
                await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_highResShadersReady).call(this, render, shaderId);
                // Waiting above keeps the image whole, but it can't make the two halves
                // match: everything already rendered used the old program. Worth saying so
                // rather than handing back an image that quietly mixes two shaders.
                if (this.verbose
                    && !warnedAboutReload
                    && __classPrivateFieldGet(this, _WilsonGL_shaderPrograms, "f")[shaderId] !== pinnedProgram) {
                    warnedAboutReload = true;
                    console.warn(`[Wilson] The shader with id ${shaderId} was reloaded while a high-res frame was rendering, so the tiles drawn before the reload used the old shader and the rest used the new one. Await readHighResPixels()/downloadHighResFrame() before reloading.`);
                }
                const readWidth = Math.min(tileWidth, width - x);
                const readHeight = Math.min(tileHeight, height - y);
                const pixels = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_renderHighResTile).call(this, {
                    shaderId,
                    x,
                    y,
                    tileWidth,
                    tileHeight,
                    readWidth,
                    readHeight,
                    width,
                    height,
                    format,
                    uniforms,
                    render,
                });
                onTile({
                    pixels,
                    col: x,
                    // x and y count up from the bottom left the way WebGL does, and images
                    // count down from the top left.
                    row: height - y - readHeight,
                    width: readWidth,
                    height: readHeight,
                });
                await __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_yieldToBrowser).call(this);
            }
        }
    }
    finally {
        // If destroy() got here first there's nothing left to put back, and asking for the
        // framebuffer that was current before would just throw.
        if (!__classPrivateFieldGet(this, _WilsonGL_destroyedGPU, "f")) {
            this.deleteFramebufferTexturePair(HIGH_RES_FRAMEBUFFER_ID);
            this.useGpuTiming = previousUseGpuTiming;
            this.useShader(previousShaderId);
            // Deleting the pair reverts the binding to the canvas but leaves the
            // tile-sized viewport in place, and useFramebuffer() is a no-op when handed
            // the id it already has -- which is exactly the case when the render started
            // on the canvas. Pointing the cached id at the framebuffer that no longer
            // exists forces a real rebind.
            __classPrivateFieldSet(this, _WilsonGL_currentFramebufferId, HIGH_RES_FRAMEBUFFER_ID, "f");
            this.useFramebuffer(previousFramebufferId);
            this.useTexture(previousTextureId);
        }
    }
}, _WilsonGL_renderHighResTile = function _WilsonGL_renderHighResTile({ shaderId, x, y, tileWidth, tileHeight, readWidth, readHeight, width, height, format, uniforms, render, }) {
    var _c;
    const previousFramebufferId = __classPrivateFieldGet(this, _WilsonGL_currentFramebufferId, "f");
    const previousTextureId = __classPrivateFieldGet(this, _WilsonGL_currentTextureId, "f");
    const previousShaderId = __classPrivateFieldGet(this, _WilsonGL_currentShaderId, "f");
    // The app may have drawn with something else between tiles; this tile is still the
    // pinned shader's. A render callback is free to switch to whatever it likes from here.
    this.useShader(shaderId);
    const uniformNames = Object.keys(uniforms);
    const previousUniforms = {};
    for (const name of uniformNames) {
        const uniform = (_c = __classPrivateFieldGet(this, _WilsonGL_uniforms, "f")[shaderId]) === null || _c === void 0 ? void 0 : _c[name];
        if ((uniform === null || uniform === void 0 ? void 0 : uniform.value) !== undefined) {
            previousUniforms[name] = uniform.value;
        }
    }
    // This also sets the viewport to the tile, since useFramebuffer() takes it from the
    // texture the framebuffer is backed by.
    this.useFramebuffer(HIGH_RES_FRAMEBUFFER_ID);
    // The quad is always the full viewport; the window is what places it in the image.
    // Deriving it from the tile's pixel rectangle rather than its index is what keeps the
    // tiles that hang off the edge lined up with the rest.
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setTileWindow).call(this, tileWidth / width, tileHeight / height, -1 + (2 * x + tileWidth) / width, -1 + (2 * y + tileHeight) / height);
    if (uniformNames.length !== 0) {
        this.setUniforms(uniforms, shaderId);
    }
    // The canvas preview of foveation would warp each tile around its own middle, and the
    // export is meant to be the real image anyway.
    const previousFoveaCenter = __classPrivateFieldGet(this, _WilsonGL_xrFoveaCenter, "f");
    const previousFoveaStrength = __classPrivateFieldGet(this, _WilsonGL_xrFoveaStrength, "f");
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, 0, 0, 0);
    render({
        framebufferId: HIGH_RES_FRAMEBUFFER_ID,
        width: tileWidth,
        height: tileHeight,
    });
    // A multi-pass callback can finish with any of its own framebuffers bound, and the
    // tile is the one that needs reading.
    this.useFramebuffer(HIGH_RES_FRAMEBUFFER_ID);
    // Only the part of the tile that's actually inside the image.
    const pixels = this.readPixels({
        row: 0,
        col: 0,
        width: readWidth,
        height: readHeight,
        format,
    });
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setTileWindow).call(this, 1, 1, 0, 0);
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_setFoveation).call(this, previousFoveaCenter[0], previousFoveaCenter[1], previousFoveaStrength);
    if (uniformNames.length !== 0) {
        this.setUniforms(previousUniforms, shaderId);
    }
    // Everything the caller had set has to be back in place before the yield that follows
    // this, not just at the end of the whole render. Otherwise the tile framebuffer stays
    // bound across it, and an animation frame landing between two tiles draws into the
    // tile instead of the canvas -- which freezes the canvas for the length of the export
    // and puts the app's frame where the next tile is about to go.
    this.useShader(previousShaderId);
    this.useFramebuffer(previousFramebufferId);
    this.useTexture(previousTextureId);
    return pixels;
}, _WilsonGL_drawingBufferColorSpace_get = function _WilsonGL_drawingBufferColorSpace_get() {
    return ("drawingBufferColorSpace" in this.gl
        && this.gl.drawingBufferColorSpace === "display-p3")
        ? "display-p3"
        : "srgb";
}, _WilsonGL_createHighResEncoder = function _WilsonGL_createHighResEncoder({ width, height, colorSpace, }) {
    if (typeof Worker !== "undefined" && typeof OffscreenCanvas !== "undefined") {
        try {
            return __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createWorkerHighResEncoder).call(this, { width, height, colorSpace });
        }
        catch (ex) {
            if (this.verbose) {
                console.warn(`[Wilson] Couldn't start the image encoding worker, so the image will be assembled on the main thread instead: ${ex}`);
            }
        }
    }
    return __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createMainThreadHighResEncoder).call(this, { width, height, colorSpace });
}, _WilsonGL_createWorkerHighResEncoder = function _WilsonGL_createWorkerHighResEncoder({ width, height, colorSpace, }) {
    const workerCode = `
			let canvas;
			let ctx;
			let colorSpace = "srgb";

			// Deliberately not an async listener: a throw inside one of those becomes an
			// unhandled rejection rather than an error event, so a tile that failed to be
			// written would be dropped silently and the image would come out wrong with
			// nothing to show for it.
			self.addEventListener("message", (event) =>
			{
				const data = event.data;

				try
				{
					if (data.type === "init")
					{
						colorSpace = data.colorSpace;

						canvas = new OffscreenCanvas(data.width, data.height);
						ctx = canvas.getContext("2d", { colorSpace });

						if (!ctx)
						{
							throw new Error("Couldn't get a 2d context to assemble the image in.");
						}

						return;
					}

					if (!ctx)
					{
						throw new Error("A tile arrived before the image was set up.");
					}

					if (data.type === "tile")
					{
						// readPixels counts rows up from the bottom of the tile, and ImageData
						// counts them down from the top.
						const rowLength = data.width * 4;
						const rows = new Uint8ClampedArray(data.pixels.length);

						for (let i = 0; i < data.height; i++)
						{
							rows.set(
								data.pixels.subarray(i * rowLength, (i + 1) * rowLength),
								(data.height - i - 1) * rowLength
							);
						}

						ctx.putImageData(
							new ImageData(rows, data.width, data.height, { colorSpace }),
							data.col,
							data.row
						);

						return;
					}

					if (data.type === "encode")
					{
						canvas.convertToBlob({ type: "image/png" }).then(
							blob => self.postMessage({ type: "blob", blob }),
							error => self.postMessage({ type: "error", message: String(error) })
						);
					}
				}

				catch(error)
				{
					self.postMessage({ type: "error", message: String(error) });
				}
			});
		`;
    const workerUrl = URL.createObjectURL(new Blob([workerCode], { type: "application/javascript" }));
    const worker = new Worker(workerUrl);
    let resolveBlob;
    let rejectBlob;
    const blobPromise = new Promise((resolve, reject) => {
        resolveBlob = resolve;
        rejectBlob = reject;
    });
    worker.addEventListener("message", (event) => {
        if (event.data.type === "blob") {
            resolveBlob(event.data.blob);
        }
        else if (event.data.type === "error") {
            rejectBlob(new Error(`[Wilson] The image encoding worker failed: ${event.data.message}`));
        }
    });
    // Attached now rather than in finish(), so that a failure while the tiles are still
    // streaming in surfaces as a rejection instead of an uncaught error in the worker.
    worker.addEventListener("error", (event) => {
        event.preventDefault();
        rejectBlob(new Error(`[Wilson] The image encoding worker failed: ${event.message}`));
    });
    worker.postMessage({ type: "init", width, height, colorSpace });
    return {
        addTile: ({ pixels, col, row, width, height }) => {
            // readPixels allocates the buffer fresh and nothing on this side looks at it
            // again, so it can be handed over instead of copied.
            worker.postMessage({ type: "tile", pixels, col, row, width, height }, [pixels.buffer]);
        },
        finish: () => {
            worker.postMessage({ type: "encode" });
            return blobPromise;
        },
        destroy: () => {
            worker.terminate();
            // Revoked here rather than straight after the constructor: the worker's script
            // is fetched asynchronously, and browsers have not always been reliable about
            // holding onto the blob across a revoke that lands mid-fetch.
            URL.revokeObjectURL(workerUrl);
        },
    };
}, _WilsonGL_createMainThreadHighResEncoder = function _WilsonGL_createMainThreadHighResEncoder({ width, height, colorSpace, }) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { colorSpace });
    if (!ctx) {
        throw new Error("[Wilson] Couldn't get a 2d context to assemble the image in.");
    }
    return {
        addTile: ({ pixels, col, row, width, height }) => {
            // readPixels counts rows up from the bottom of the tile, and ImageData counts
            // them down from the top.
            const rowLength = width * 4;
            const rows = new Uint8ClampedArray(pixels.length);
            for (let i = 0; i < height; i++) {
                rows.set(pixels.subarray(i * rowLength, (i + 1) * rowLength), (height - i - 1) * rowLength);
            }
            ctx.putImageData(new ImageData(rows, width, height, { colorSpace }), col, row);
        },
        finish: () => new Promise(resolve => canvas.toBlob(resolve)),
        destroy: () => { },
    };
}, _WilsonGL_syncXRControllers = function _WilsonGL_syncXRControllers() {
    if (!__classPrivateFieldGet(this, _WilsonGL_xrData, "f")) {
        return;
    }
    const inputSources = __classPrivateFieldGet(this, _WilsonGL_xrData, "f").session.inputSources;
    let added = null;
    let removed = null;
    for (const inputSource of inputSources) {
        if (!__classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").has(inputSource)) {
            const data = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_createXRControllerData).call(this, inputSource);
            __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").set(inputSource, data);
            (added = added !== null && added !== void 0 ? added : []).push(data.controller);
        }
    }
    for (const [inputSource, data] of __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f")) {
        let stillConnected = false;
        for (const currentInputSource of inputSources) {
            if (currentInputSource === inputSource) {
                stillConnected = true;
                break;
            }
        }
        if (!stillConnected) {
            // Reset silently rather than dispatching button events for a device that no
            // longer exists; onControllerDisconnect is the signal for that.
            __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_releaseXRControllerButtons).call(this, data.controller, false);
            data.controller.targetRay = null;
            data.controller.grip = null;
            __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").delete(inputSource);
            (removed = removed !== null && removed !== void 0 ? removed : []).push(data.controller);
        }
    }
    if (!added && !removed) {
        return;
    }
    __classPrivateFieldSet(this, _WilsonGL_xrControllerList, [], "f");
    for (const data of __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").values()) {
        __classPrivateFieldGet(this, _WilsonGL_xrControllerList, "f").push(data.controller);
    }
    if (removed) {
        for (const controller of removed) {
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onControllerDisconnect(controller);
        }
    }
    if (added) {
        for (const controller of added) {
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onControllerConnect(controller);
        }
    }
}, _WilsonGL_createXRControllerData = function _WilsonGL_createXRControllerData(inputSource) {
    const buttons = {};
    for (const name of XR_BUTTON_NAMES) {
        buttons[name] = createXRButtonState();
    }
    const controller = {
        inputSource,
        handedness: inputSource.handedness,
        targetRay: null,
        grip: null,
        buttons,
        thumbstick: [0, 0],
        pulse: (intensity, duration) => {
            var _c, _d;
            // WebXR uses the Gamepad API's hapticActuators rather than the vibrationActuator
            // that the mainline API settled on, and plenty of devices have neither.
            const actuator = (_d = (_c = inputSource.gamepad) === null || _c === void 0 ? void 0 : _c.hapticActuators) === null || _d === void 0 ? void 0 : _d[0];
            if (!actuator) {
                return Promise.resolve(false);
            }
            return actuator
                .pulse(Math.min(Math.max(intensity, 0), 1), duration)
                .catch(() => false);
        },
    };
    return {
        controller,
        targetRayMatrix: new Float32Array(16),
        gripMatrix: new Float32Array(16),
    };
}, _WilsonGL_readXRPoseMatrix = function _WilsonGL_readXRPoseMatrix(frame, space, refSpace, target) {
    let pose;
    try {
        pose = frame.getPose(space, refSpace);
    }
    catch (ex) {
        return null;
    }
    if (!pose) {
        return null;
    }
    target.set(pose.transform.matrix);
    return target;
}, _WilsonGL_updateXRControllers = function _WilsonGL_updateXRControllers(frame, refSpace) {
    var _c, _d;
    __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_syncXRControllers).call(this);
    // Button transitions are collected and dispatched after every controller has been
    // updated, so that a callback reading a second controller sees this frame's state
    // rather than the last frame's.
    let buttonEvents = null;
    for (const data of __classPrivateFieldGet(this, _WilsonGL_xrControllerData, "f").values()) {
        const { controller } = data;
        const { inputSource } = controller;
        controller.targetRay = __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_readXRPoseMatrix).call(this, frame, inputSource.targetRaySpace, refSpace, data.targetRayMatrix);
        controller.grip = inputSource.gripSpace
            ? __classPrivateFieldGet(this, _WilsonGL_instances, "m", _WilsonGL_readXRPoseMatrix).call(this, frame, inputSource.gripSpace, refSpace, data.gripMatrix)
            : null;
        const gamepad = inputSource.gamepad;
        // Gaze input has no gamepad at all, and so has nothing to poll.
        if (!gamepad) {
            continue;
        }
        const axes = gamepad.axes;
        // Axes 0 and 1 are the touchpad, which Wilson doesn't expose. The raw axes are
        // +y down, which is backwards from how a stick is usually read.
        controller.thumbstick[0] = (_c = axes[2]) !== null && _c !== void 0 ? _c : 0;
        controller.thumbstick[1] = -((_d = axes[3]) !== null && _d !== void 0 ? _d : 0);
        // Anything past the xr-standard mapping is device-specific (a Quest's thumbrest, say)
        // and isn't exposed.
        const numButtons = Math.min(gamepad.buttons.length, XR_BUTTON_NAMES.length);
        for (let i = 0; i < numButtons; i++) {
            const name = XR_BUTTON_NAMES[i];
            const state = controller.buttons[name];
            const button = gamepad.buttons[i];
            const wasPressed = state.pressed;
            state.pressed = button.pressed;
            state.value = button.value;
            if (state.pressed !== wasPressed) {
                (buttonEvents = buttonEvents !== null && buttonEvents !== void 0 ? buttonEvents : []).push({
                    controller,
                    name,
                    state,
                    pressed: state.pressed
                });
            }
        }
    }
    if (!buttonEvents) {
        return;
    }
    for (const { controller, name, state, pressed } of buttonEvents) {
        const callback = pressed
            ? __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onButtonDown
            : __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onButtonUp;
        callback({ controller, name, state });
    }
}, _WilsonGL_releaseXRControllerButtons = function _WilsonGL_releaseXRControllerButtons(controller, dispatch) {
    for (const name of XR_BUTTON_NAMES) {
        const state = controller.buttons[name];
        const wasPressed = state.pressed;
        state.pressed = false;
        state.value = 0;
        if (wasPressed && dispatch) {
            __classPrivateFieldGet(this, _WilsonGL_xrCallbacks, "f").onButtonUp({ controller, name, state });
        }
    }
    controller.thumbstick[0] = 0;
    controller.thumbstick[1] = 0;
}, _WilsonGL_clearXRFunctions = function _WilsonGL_clearXRFunctions() {
    __classPrivateFieldSet(this, _WilsonGL_xrCallbacks, {
        onEnter: () => { },
        onExit: () => { },
        onFrameStart: () => { },
        onAvailabilityChange: () => { },
        onVisibilityChange: (state) => { },
        onControllerConnect: () => { },
        onControllerDisconnect: () => { },
        onButtonDown: () => { },
        onButtonUp: () => { }
    }, "f");
    __classPrivateFieldSet(this, _WilsonGL_renderXRFrame, () => { }, "f");
}, _WilsonGL_applyXRTargetFrameRate = function _WilsonGL_applyXRTargetFrameRate() {
    var _c;
    const session = (_c = __classPrivateFieldGet(this, _WilsonGL_xrData, "f")) === null || _c === void 0 ? void 0 : _c.session;
    if (!session || __classPrivateFieldGet(this, _WilsonGL_xrTargetFrameRate, "f") === undefined) {
        return;
    }
    const supportedFrameRates = session.supportedFrameRates;
    if (!supportedFrameRates || supportedFrameRates.length === 0) {
        if (this.verbose) {
            console.warn("[Wilson] This device doesn't support setting the XR frame rate.");
        }
        return;
    }
    // updateTargetFrameRate rejects on anything not in supportedFrameRates.
    let closestRate = supportedFrameRates[0];
    for (const rate of supportedFrameRates) {
        if (Math.abs(rate - __classPrivateFieldGet(this, _WilsonGL_xrTargetFrameRate, "f"))
            < Math.abs(closestRate - __classPrivateFieldGet(this, _WilsonGL_xrTargetFrameRate, "f"))) {
            closestRate = rate;
        }
    }
    if (this.verbose) {
        console.log(`[Wilson] Available XR framerates are ${supportedFrameRates}; using ${closestRate}.`);
    }
    session.updateTargetFrameRate(closestRate).catch((ex) => {
        if (this.verbose) {
            console.warn(`[Wilson] Couldn't set the XR frame rate: ${ex}`);
        }
    });
};
_WilsonGL_vertexShaderSource = { value: /* glsl*/ `
		attribute vec3 position;
		varying vec2 uv;
		varying vec2 uvTile;
		varying vec2 wilsonUvLinear;

		// The window of the image that this draw covers, which is all of it except when
		// readHighResPixels() is rendering a tile. Keeping it here rather than in the fragment
		// shader is what lets tiled rendering work without any shader knowing about it: uv
		// spans the whole image no matter which tile is being drawn.
		uniform vec2 wilsonUvScale;
		uniform vec2 wilsonUvCenter;

		void main(void)
		{
			gl_Position = vec4(position, 1.0);

			//Interpolate quad coordinates in the fragment shader.
			uv = position.xy * wilsonUvScale + wilsonUvCenter;

			// Always the full -1 to 1 range, so a shader sampling a framebuffer that was drawn
			// by an earlier pass of the same tile has coordinates that line up with it.
			uvTile = position.xy;

			// What a foveated fragment shader warps into uv, since the warp isn't linear and
			// so can't happen here.
			wilsonUvLinear = position.xy;
		}
	` };
