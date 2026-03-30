"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4386], {
        34386: function(e, t, o) {
            o.d(t, {
                Z: function() {
                    return F
                }
            });
            var r = o(63366),
                n = o(87462),
                l = o(67294),
                a = o(86010),
                p = o(94780),
                i = o(76591),
                s = o(8423),
                u = o(90948),
                c = o(2734),
                m = o(71657),
                d = o(98216),
                h = o(96514),
                g = o(34095),
                f = o(2068),
                v = o(51705),
                T = o(27909),
                Z = o(39184),
                b = o(49299),
                y = o(1588),
                w = o(34867);

            function getTooltipUtilityClass(e) {
                return (0, w.ZP)("MuiTooltip", e)
            }
            let x = (0, y.Z)("MuiTooltip", ["popper", "popperInteractive", "popperArrow", "popperClose", "tooltip", "tooltipArrow", "touch", "tooltipPlacementLeft", "tooltipPlacementRight", "tooltipPlacementTop", "tooltipPlacementBottom", "arrow"]);
            var R = o(85893);
            let E = ["arrow", "children", "classes", "components", "componentsProps", "describeChild", "disableFocusListener", "disableHoverListener", "disableInteractive", "disableTouchListener", "enterDelay", "enterNextDelay", "enterTouchDelay", "followCursor", "id", "leaveDelay", "leaveTouchDelay", "onClose", "onOpen", "open", "placement", "PopperComponent", "PopperProps", "slotProps", "slots", "title", "TransitionComponent", "TransitionProps"],
                useUtilityClasses = e => {
                    let {
                        classes: t,
                        disableInteractive: o,
                        arrow: r,
                        touch: n,
                        placement: l
                    } = e, a = {
                        popper: ["popper", !o && "popperInteractive", r && "popperArrow"],
                        tooltip: ["tooltip", r && "tooltipArrow", n && "touch", `tooltipPlacement${(0,d.Z)(l.split("-")[0])}`],
                        arrow: ["arrow"]
                    };
                    return (0, p.Z)(a, getTooltipUtilityClass, t)
                },
                M = (0, u.ZP)(g.Z, {
                    name: "MuiTooltip",
                    slot: "Popper",
                    overridesResolver: (e, t) => {
                        let {
                            ownerState: o
                        } = e;
                        return [t.popper, !o.disableInteractive && t.popperInteractive, o.arrow && t.popperArrow, !o.open && t.popperClose]
                    }
                })(({
                    theme: e,
                    ownerState: t,
                    open: o
                }) => (0, n.Z)({
                    zIndex: (e.vars || e).zIndex.tooltip,
                    pointerEvents: "none"
                }, !t.disableInteractive && {
                    pointerEvents: "auto"
                }, !o && {
                    pointerEvents: "none"
                }, t.arrow && {
                    [`&[data-popper-placement*="bottom"] .${x.arrow}`]: {
                        top: 0,
                        marginTop: "-0.71em",
                        "&::before": {
                            transformOrigin: "0 100%"
                        }
                    },
                    [`&[data-popper-placement*="top"] .${x.arrow}`]: {
                        bottom: 0,
                        marginBottom: "-0.71em",
                        "&::before": {
                            transformOrigin: "100% 0"
                        }
                    },
                    [`&[data-popper-placement*="right"] .${x.arrow}`]: (0, n.Z)({}, t.isRtl ? {
                        right: 0,
                        marginRight: "-0.71em"
                    } : {
                        left: 0,
                        marginLeft: "-0.71em"
                    }, {
                        height: "1em",
                        width: "0.71em",
                        "&::before": {
                            transformOrigin: "100% 100%"
                        }
                    }),
                    [`&[data-popper-placement*="left"] .${x.arrow}`]: (0, n.Z)({}, t.isRtl ? {
                        left: 0,
                        marginLeft: "-0.71em"
                    } : {
                        right: 0,
                        marginRight: "-0.71em"
                    }, {
                        height: "1em",
                        width: "0.71em",
                        "&::before": {
                            transformOrigin: "0 0"
                        }
                    })
                })),
                C = (0, u.ZP)("div", {
                    name: "MuiTooltip",
                    slot: "Tooltip",
                    overridesResolver: (e, t) => {
                        let {
                            ownerState: o
                        } = e;
                        return [t.tooltip, o.touch && t.touch, o.arrow && t.tooltipArrow, t[`tooltipPlacement${(0,d.Z)(o.placement.split("-")[0])}`]]
                    }
                })(({
                    theme: e,
                    ownerState: t
                }) => (0, n.Z)({
                    backgroundColor: e.vars ? e.vars.palette.Tooltip.bg : (0, s.Fq)(e.palette.grey[700], .92),
                    borderRadius: (e.vars || e).shape.borderRadius,
                    color: (e.vars || e).palette.common.white,
                    fontFamily: e.typography.fontFamily,
                    padding: "4px 8px",
                    fontSize: e.typography.pxToRem(11),
                    maxWidth: 300,
                    margin: 2,
                    wordWrap: "break-word",
                    fontWeight: e.typography.fontWeightMedium
                }, t.arrow && {
                    position: "relative",
                    margin: 0
                }, t.touch && {
                    padding: "8px 16px",
                    fontSize: e.typography.pxToRem(14),
                    lineHeight: `${Math.round(1e5*(16/14))/1e5}em`,
                    fontWeight: e.typography.fontWeightRegular
                }, {
                    [`.${x.popper}[data-popper-placement*="left"] &`]: (0, n.Z)({
                        transformOrigin: "right center"
                    }, t.isRtl ? (0, n.Z)({
                        marginLeft: "14px"
                    }, t.touch && {
                        marginLeft: "24px"
                    }) : (0, n.Z)({
                        marginRight: "14px"
                    }, t.touch && {
                        marginRight: "24px"
                    })),
                    [`.${x.popper}[data-popper-placement*="right"] &`]: (0, n.Z)({
                        transformOrigin: "left center"
                    }, t.isRtl ? (0, n.Z)({
                        marginRight: "14px"
                    }, t.touch && {
                        marginRight: "24px"
                    }) : (0, n.Z)({
                        marginLeft: "14px"
                    }, t.touch && {
                        marginLeft: "24px"
                    })),
                    [`.${x.popper}[data-popper-placement*="top"] &`]: (0, n.Z)({
                        transformOrigin: "center bottom",
                        marginBottom: "14px"
                    }, t.touch && {
                        marginBottom: "24px"
                    }),
                    [`.${x.popper}[data-popper-placement*="bottom"] &`]: (0, n.Z)({
                        transformOrigin: "center top",
                        marginTop: "14px"
                    }, t.touch && {
                        marginTop: "24px"
                    })
                })),
                P = (0, u.ZP)("span", {
                    name: "MuiTooltip",
                    slot: "Arrow",
                    overridesResolver: (e, t) => t.arrow
                })(({
                    theme: e
                }) => ({
                    overflow: "hidden",
                    position: "absolute",
                    width: "1em",
                    height: "0.71em",
                    boxSizing: "border-box",
                    color: e.vars ? e.vars.palette.Tooltip.bg : (0, s.Fq)(e.palette.grey[700], .9),
                    "&::before": {
                        content: '""',
                        margin: "auto",
                        display: "block",
                        width: "100%",
                        height: "100%",
                        backgroundColor: "currentColor",
                        transform: "rotate(45deg)"
                    }
                })),
                L = !1,
                O = null,
                k = {
                    x: 0,
                    y: 0
                };

            function composeEventHandler(e, t) {
                return o => {
                    t && t(o), e(o)
                }
            }
            let S = l.forwardRef(function(e, t) {
                var o, p, s, u, d, y, w, x, S, F, N, B, $, W, A, I, D, U, H;
                let j = (0, m.Z)({
                        props: e,
                        name: "MuiTooltip"
                    }),
                    {
                        arrow: z = !1,
                        children: _,
                        components: K = {},
                        componentsProps: q = {},
                        describeChild: X = !1,
                        disableFocusListener: Y = !1,
                        disableHoverListener: G = !1,
                        disableInteractive: J = !1,
                        disableTouchListener: Q = !1,
                        enterDelay: V = 100,
                        enterNextDelay: ee = 0,
                        enterTouchDelay: et = 700,
                        followCursor: eo = !1,
                        id: er,
                        leaveDelay: en = 0,
                        leaveTouchDelay: el = 1500,
                        onClose: ea,
                        onOpen: ep,
                        open: ei,
                        placement: es = "bottom",
                        PopperComponent: eu,
                        PopperProps: ec = {},
                        slotProps: em = {},
                        slots: ed = {},
                        title: eh,
                        TransitionComponent: eg = h.Z,
                        TransitionProps: ef
                    } = j,
                    ev = (0, r.Z)(j, E),
                    eT = (0, c.Z)(),
                    eZ = "rtl" === eT.direction,
                    [eb, ey] = l.useState(),
                    [ew, ex] = l.useState(null),
                    eR = l.useRef(!1),
                    eE = J || eo,
                    eM = l.useRef(),
                    eC = l.useRef(),
                    eP = l.useRef(),
                    eL = l.useRef(),
                    [eO, ek] = (0, b.Z)({
                        controlled: ei,
                        default: !1,
                        name: "Tooltip",
                        state: "open"
                    }),
                    eS = eO,
                    eF = (0, T.Z)(er),
                    eN = l.useRef(),
                    eB = l.useCallback(() => {
                        void 0 !== eN.current && (document.body.style.WebkitUserSelect = eN.current, eN.current = void 0), clearTimeout(eL.current)
                    }, []);
                l.useEffect(() => () => {
                    clearTimeout(eM.current), clearTimeout(eC.current), clearTimeout(eP.current), eB()
                }, [eB]);
                let handleOpen = e => {
                        clearTimeout(O), L = !0, ek(!0), ep && !eS && ep(e)
                    },
                    e$ = (0, f.Z)(e => {
                        clearTimeout(O), O = setTimeout(() => {
                            L = !1
                        }, 800 + en), ek(!1), ea && eS && ea(e), clearTimeout(eM.current), eM.current = setTimeout(() => {
                            eR.current = !1
                        }, eT.transitions.duration.shortest)
                    }),
                    handleEnter = e => {
                        eR.current && "touchstart" !== e.type || (eb && eb.removeAttribute("title"), clearTimeout(eC.current), clearTimeout(eP.current), V || L && ee ? eC.current = setTimeout(() => {
                            handleOpen(e)
                        }, L ? ee : V) : handleOpen(e))
                    },
                    handleLeave = e => {
                        clearTimeout(eC.current), clearTimeout(eP.current), eP.current = setTimeout(() => {
                            e$(e)
                        }, en)
                    },
                    {
                        isFocusVisibleRef: eW,
                        onBlur: eA,
                        onFocus: eI,
                        ref: eD
                    } = (0, Z.Z)(),
                    [, eU] = l.useState(!1),
                    handleBlur = e => {
                        eA(e), !1 === eW.current && (eU(!1), handleLeave(e))
                    },
                    handleFocus = e => {
                        eb || ey(e.currentTarget), eI(e), !0 === eW.current && (eU(!0), handleEnter(e))
                    },
                    detectTouchStart = e => {
                        eR.current = !0;
                        let t = _.props;
                        t.onTouchStart && t.onTouchStart(e)
                    };
                l.useEffect(() => {
                    if (eS) return document.addEventListener("keydown", handleKeyDown), () => {
                        document.removeEventListener("keydown", handleKeyDown)
                    };

                    function handleKeyDown(e) {
                        ("Escape" === e.key || "Esc" === e.key) && e$(e)
                    }
                }, [e$, eS]);
                let eH = (0, v.Z)(_.ref, eD, ey, t);
                eh || 0 === eh || (eS = !1);
                let ej = l.useRef(),
                    ez = {},
                    e_ = "string" == typeof eh;
                X ? (ez.title = eS || !e_ || G ? null : eh, ez["aria-describedby"] = eS ? eF : null) : (ez["aria-label"] = e_ ? eh : null, ez["aria-labelledby"] = eS && !e_ ? eF : null);
                let eK = (0, n.Z)({}, ez, ev, _.props, {
                        className: (0, a.Z)(ev.className, _.props.className),
                        onTouchStart: detectTouchStart,
                        ref: eH
                    }, eo ? {
                        onMouseMove: e => {
                            let t = _.props;
                            t.onMouseMove && t.onMouseMove(e), k = {
                                x: e.clientX,
                                y: e.clientY
                            }, ej.current && ej.current.update()
                        }
                    } : {}),
                    eq = {};
                Q || (eK.onTouchStart = e => {
                    detectTouchStart(e), clearTimeout(eP.current), clearTimeout(eM.current), eB(), eN.current = document.body.style.WebkitUserSelect, document.body.style.WebkitUserSelect = "none", eL.current = setTimeout(() => {
                        document.body.style.WebkitUserSelect = eN.current, handleEnter(e)
                    }, et)
                }, eK.onTouchEnd = e => {
                    _.props.onTouchEnd && _.props.onTouchEnd(e), eB(), clearTimeout(eP.current), eP.current = setTimeout(() => {
                        e$(e)
                    }, el)
                }), G || (eK.onMouseOver = composeEventHandler(handleEnter, eK.onMouseOver), eK.onMouseLeave = composeEventHandler(handleLeave, eK.onMouseLeave), eE || (eq.onMouseOver = handleEnter, eq.onMouseLeave = handleLeave)), Y || (eK.onFocus = composeEventHandler(handleFocus, eK.onFocus), eK.onBlur = composeEventHandler(handleBlur, eK.onBlur), eE || (eq.onFocus = handleFocus, eq.onBlur = handleBlur));
                let eX = l.useMemo(() => {
                        var e;
                        let t = [{
                            name: "arrow",
                            enabled: !!ew,
                            options: {
                                element: ew,
                                padding: 4
                            }
                        }];
                        return null != (e = ec.popperOptions) && e.modifiers && (t = t.concat(ec.popperOptions.modifiers)), (0, n.Z)({}, ec.popperOptions, {
                            modifiers: t
                        })
                    }, [ew, ec]),
                    eY = (0, n.Z)({}, j, {
                        isRtl: eZ,
                        arrow: z,
                        disableInteractive: eE,
                        placement: es,
                        PopperComponentProp: eu,
                        touch: eR.current
                    }),
                    eG = useUtilityClasses(eY),
                    eJ = null != (o = null != (p = ed.popper) ? p : K.Popper) ? o : M,
                    eQ = null != (s = null != (u = null != (d = ed.transition) ? d : K.Transition) ? u : eg) ? s : h.Z,
                    eV = null != (y = null != (w = ed.tooltip) ? w : K.Tooltip) ? y : C,
                    e0 = null != (x = null != (S = ed.arrow) ? S : K.Arrow) ? x : P,
                    e1 = (0, i.Z)(eJ, (0, n.Z)({}, ec, null != (F = em.popper) ? F : q.popper, {
                        className: (0, a.Z)(eG.popper, null == ec ? void 0 : ec.className, null == (N = null != (B = em.popper) ? B : q.popper) ? void 0 : N.className)
                    }), eY),
                    e4 = (0, i.Z)(eQ, (0, n.Z)({}, ef, null != ($ = em.transition) ? $ : q.transition), eY),
                    e7 = (0, i.Z)(eV, (0, n.Z)({}, null != (W = em.tooltip) ? W : q.tooltip, {
                        className: (0, a.Z)(eG.tooltip, null == (A = null != (I = em.tooltip) ? I : q.tooltip) ? void 0 : A.className)
                    }), eY),
                    e8 = (0, i.Z)(e0, (0, n.Z)({}, null != (D = em.arrow) ? D : q.arrow, {
                        className: (0, a.Z)(eG.arrow, null == (U = null != (H = em.arrow) ? H : q.arrow) ? void 0 : U.className)
                    }), eY);
                return (0, R.jsxs)(l.Fragment, {
                    children: [l.cloneElement(_, eK), (0, R.jsx)(eJ, (0, n.Z)({
                        as: null != eu ? eu : g.Z,
                        placement: es,
                        anchorEl: eo ? {
                            getBoundingClientRect: () => ({
                                top: k.y,
                                left: k.x,
                                right: k.x,
                                bottom: k.y,
                                width: 0,
                                height: 0
                            })
                        } : eb,
                        popperRef: ej,
                        open: !!eb && eS,
                        id: eF,
                        transition: !0
                    }, eq, e1, {
                        popperOptions: eX,
                        children: ({
                            TransitionProps: e
                        }) => (0, R.jsx)(eQ, (0, n.Z)({
                            timeout: eT.transitions.duration.shorter
                        }, e, e4, {
                            children: (0, R.jsxs)(eV, (0, n.Z)({}, e7, {
                                children: [eh, z ? (0, R.jsx)(e0, (0, n.Z)({}, e8, {
                                    ref: ex
                                })) : null]
                            }))
                        }))
                    }))]
                })
            });
            var F = S
        }
    }
]);