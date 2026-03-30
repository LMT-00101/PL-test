"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2189], {
        42189: function(e, t, r) {
            let l, a, i;
            r.d(t, {
                E: function() {
                    return eT
                }
            });
            var o = r(67294);
            /*!
             * OverlayScrollbars
             * Version: 2.14.0
             *
             * Copyright (c) Rene Haas | KingSora.
             * https://github.com/KingSora
             *
             * Released under the MIT license.
             */
            let createCache = (e, t) => {
                    let r;
                    let {
                        o: l,
                        i: a,
                        u: i
                    } = e, o = l, cacheUpdateContextual = (e, t) => {
                        let l = o,
                            c = t || (a ? !a(l, e) : l !== e);
                        return (c || i) && (o = e, r = l), [o, c, r]
                    };
                    return [t ? e => cacheUpdateContextual(t(o, r), e) : cacheUpdateContextual, e => [o, !!e, r]]
                },
                c = "undefined" != typeof window && "undefined" != typeof HTMLElement && !!window.document,
                d = c ? window : {},
                p = Math.max,
                g = Math.min,
                v = Math.round,
                y = Math.abs,
                b = Math.sign,
                h = d.cancelAnimationFrame,
                S = d.requestAnimationFrame,
                C = d.setTimeout,
                E = d.clearTimeout,
                getApi = e => void 0 !== d[e] ? d[e] : void 0,
                A = getApi("MutationObserver"),
                w = getApi("IntersectionObserver"),
                O = getApi("ResizeObserver"),
                x = getApi("ScrollTimeline"),
                isUndefined = e => void 0 === e,
                isNull = e => null === e,
                isNumber = e => "number" == typeof e,
                isString = e => "string" == typeof e,
                isBoolean = e => "boolean" == typeof e,
                isFunction = e => "function" == typeof e,
                isArray = e => Array.isArray(e),
                isObject = e => "object" == typeof e && !isArray(e) && !isNull(e),
                isArrayLike = e => {
                    let t = !!e && e.length,
                        r = isNumber(t) && t > -1 && t % 1 == 0;
                    return (!!isArray(e) || !isFunction(e) && !!r) && (!(t > 0 && isObject(e)) || t - 1 in e)
                },
                isPlainObject = e => !!e && e.constructor === Object,
                isHTMLElement = e => e instanceof HTMLElement,
                isElement = e => e instanceof Element;

            function each(e, t) {
                if (isArrayLike(e))
                    for (let r = 0; r < e.length && !1 !== t(e[r], r, e); r++);
                else e && each(Object.keys(e), r => t(e[r], r, e));
                return e
            }
            let inArray = (e, t) => e.indexOf(t) >= 0,
                concat = (e, t) => e.concat(t),
                push = (e, t, r) => (!isString(t) && isArrayLike(t) ? Array.prototype.push.apply(e, t) : e.push(t), e),
                from = e => Array.from(e || []),
                createOrKeepArray = e => isArray(e) ? e : !isString(e) && isArrayLike(e) ? from(e) : [e],
                isEmptyArray = e => !!e && !e.length,
                deduplicateArray = e => from(new Set(e)),
                runEachAndClear = (e, t, r) => {
                    each(e, e => !e || e.apply(void 0, t || [])), r || (e.length = 0)
                },
                D = "paddingTop",
                T = "paddingRight",
                L = "paddingLeft",
                k = "paddingBottom",
                P = "marginLeft",
                M = "marginRight",
                H = "marginBottom",
                I = "overflowX",
                $ = "overflowY",
                z = "width",
                R = "height",
                F = "visible",
                N = "hidden",
                V = "scroll",
                capitalizeFirstLetter = e => {
                    let t = String(e || "");
                    return t ? t[0].toUpperCase() + t.slice(1) : ""
                },
                equal = (e, t, r, l) => {
                    if (e && t) {
                        let l = !0;
                        return each(r, r => {
                            let a = e[r],
                                i = t[r];
                            a !== i && (l = !1)
                        }), l
                    }
                    return !1
                },
                equalWH = (e, t) => equal(e, t, ["w", "h"]),
                equalXY = (e, t) => equal(e, t, ["x", "y"]),
                equalTRBL = (e, t) => equal(e, t, ["t", "r", "b", "l"]),
                bind = (e, ...t) => e.bind(0, ...t),
                selfClearTimeout = e => {
                    let t;
                    let r = e ? C : S,
                        l = e ? E : h;
                    return [a => {
                        l(t), t = r(() => a(), isFunction(e) ? e() : e)
                    }, () => l(t)]
                },
                getDebouncer = e => {
                    let t = isFunction(e) ? e() : e;
                    if (isNumber(t)) {
                        let e = t ? C : S,
                            r = t ? E : h;
                        return l => {
                            let a = e(() => l(), t);
                            return () => {
                                r(a)
                            }
                        }
                    }
                    return t && t._
                },
                debounce = (e, t) => {
                    let r, l, a, i;
                    let {
                        p: o,
                        v: c,
                        S: d,
                        m: p
                    } = t || {}, u = function(t) {
                        l && l(), r && r(), i = l = r = a = void 0, e.apply(this, t)
                    }, mergeParms = e => p && a ? p(a, e) : e, flush = () => {
                        l && a && u(mergeParms(a) || a)
                    }, f = function() {
                        let e = from(arguments),
                            t = getDebouncer(o);
                        if (t) {
                            let o = "function" == typeof d ? d() : d,
                                p = getDebouncer(c),
                                g = mergeParms(e),
                                v = g || e,
                                y = u.bind(0, v);
                            l && l(), o && !i ? (y(), i = !0, l = t(() => i = void 0)) : (l = t(y), p && !r && (r = p(flush))), a = v
                        } else u(e)
                    };
                    return f.O = flush, f
                },
                overlayscrollbars_hasOwnProperty = (e, t) => Object.prototype.hasOwnProperty.call(e, t),
                keys = e => e ? Object.keys(e) : [],
                assignDeep = (e, t, r, l, a, i, o) => {
                    let c = [t, r, l, a, i, o];
                    return ("object" != typeof e || isNull(e)) && !isFunction(e) && (e = {}), each(c, t => {
                        each(t, (r, l) => {
                            let a = t[l];
                            if (e === a) return !0;
                            let i = isArray(a);
                            if (a && isPlainObject(a)) {
                                let t = e[l],
                                    r = t;
                                i && !isArray(t) ? r = [] : i || isPlainObject(t) || (r = {}), e[l] = assignDeep(r, a)
                            } else e[l] = i ? a.slice() : a
                        })
                    }), e
                },
                removeUndefinedProperties = (e, t) => each(assignDeep({}, e), (e, t, r) => {
                    void 0 === e ? delete r[t] : e && isPlainObject(e) && (r[t] = removeUndefinedProperties(e))
                }),
                isEmptyObject = e => !keys(e).length,
                noop = () => {},
                capNumber = (e, t, r) => p(e, g(t, r)),
                getDomTokensArray = e => deduplicateArray((isArray(e) ? e : (e || "").split(" ")).filter(e => e)),
                getAttr = (e, t) => e && e.getAttribute(t),
                hasAttr = (e, t) => e && e.hasAttribute(t),
                setAttrs = (e, t, r) => {
                    each(getDomTokensArray(t), t => {
                        e && e.setAttribute(t, String(r || ""))
                    })
                },
                removeAttrs = (e, t) => {
                    each(getDomTokensArray(t), t => e && e.removeAttribute(t))
                },
                domTokenListAttr = (e, t) => {
                    let r = getDomTokensArray(getAttr(e, t)),
                        l = bind(setAttrs, e, t),
                        domTokenListOperation = (e, t) => {
                            let l = new Set(r);
                            return each(getDomTokensArray(e), e => {
                                l[t](e)
                            }), from(l).join(" ")
                        };
                    return {
                        C: e => l(domTokenListOperation(e, "delete")),
                        $: e => l(domTokenListOperation(e, "add")),
                        H: e => {
                            let t = getDomTokensArray(e);
                            return t.reduce((e, t) => e && r.includes(t), t.length > 0)
                        }
                    }
                },
                removeAttrClass = (e, t, r) => (domTokenListAttr(e, t).C(r), bind(addAttrClass, e, t, r)),
                addAttrClass = (e, t, r) => (domTokenListAttr(e, t).$(r), bind(removeAttrClass, e, t, r)),
                addRemoveAttrClass = (e, t, r, l) => (l ? addAttrClass : removeAttrClass)(e, t, r),
                hasAttrClass = (e, t, r) => domTokenListAttr(e, t).H(r),
                createDomTokenListClass = e => domTokenListAttr(e, "class"),
                removeClass = (e, t) => {
                    createDomTokenListClass(e).C(t)
                },
                addClass = (e, t) => (createDomTokenListClass(e).$(t), bind(removeClass, e, t)),
                find = (e, t) => {
                    let r = t ? isElement(t) && t : document;
                    return r ? from(r.querySelectorAll(e)) : []
                },
                findFirst = (e, t) => {
                    let r = t ? isElement(t) && t : document;
                    return r && r.querySelector(e)
                },
                is = (e, t) => isElement(e) && e.matches(t),
                isBodyElement = e => is(e, "body"),
                contents = e => e ? from(e.childNodes) : [],
                overlayscrollbars_parent = e => e && e.parentElement,
                closest = (e, t) => isElement(e) && e.closest(t),
                getFocusedElement = e => document.activeElement,
                liesBetween = (e, t, r) => {
                    let l = closest(e, t),
                        a = e && findFirst(r, l),
                        i = closest(a, t) === l;
                    return !!l && !!a && (l === e || a === e || i && closest(closest(e, r), t) !== l)
                },
                removeElements = e => {
                    each(createOrKeepArray(e), e => {
                        let t = overlayscrollbars_parent(e);
                        e && t && t.removeChild(e)
                    })
                },
                appendChildren = (e, t) => bind(removeElements, e && t && each(createOrKeepArray(t), t => {
                    t && e.appendChild(t)
                })),
                getTrustedTypePolicy = () => l,
                createDiv = e => {
                    let t = document.createElement("div");
                    return setAttrs(t, "class", e), t
                },
                createDOM = e => {
                    let t = createDiv(),
                        r = getTrustedTypePolicy(),
                        l = e.trim();
                    return t.innerHTML = r ? r.createHTML(l) : l, each(contents(t), e => removeElements(e))
                },
                getCSSVal = (e, t) => e.getPropertyValue(t) || e[t] || "",
                validFiniteNumber = e => {
                    let t = e || 0;
                    return isFinite(t) ? t : 0
                },
                parseToZeroOrNumber = e => validFiniteNumber(parseFloat(e || "")),
                roundCssNumber = e => Math.round(1e4 * e) / 1e4,
                numberToCssPx = e => `${roundCssNumber(validFiniteNumber(e))}px`;

            function setStyles(e, t) {
                e && t && each(t, (t, r) => {
                    try {
                        let l = e.style,
                            a = isNull(t) || isBoolean(t) ? "" : isNumber(t) ? numberToCssPx(t) : t;
                        0 === r.indexOf("--") ? l.setProperty(r, a) : l[r] = a
                    } catch (e) {}
                })
            }

            function getStyles(e, t, r) {
                let l = isString(t),
                    a = l ? "" : {};
                if (e) {
                    let i = d.getComputedStyle(e, r) || e.style;
                    a = l ? getCSSVal(i, t) : from(t).reduce((e, t) => (e[t] = getCSSVal(i, t), e), a)
                }
                return a
            }
            let topRightBottomLeft = (e, t, r) => {
                    let l = t ? `${t}-` : "",
                        a = r ? `-${r}` : "",
                        i = `${l}top${a}`,
                        o = `${l}right${a}`,
                        c = `${l}bottom${a}`,
                        d = `${l}left${a}`,
                        p = getStyles(e, [i, o, c, d]);
                    return {
                        t: parseToZeroOrNumber(p[i]),
                        r: parseToZeroOrNumber(p[o]),
                        b: parseToZeroOrNumber(p[c]),
                        l: parseToZeroOrNumber(p[d])
                    }
                },
                getTrasformTranslateValue = (e, t) => `translate${isObject(e)?`(${e.x},${e.y})`:`${t?"X":"Y"}(${e})`}`,
                elementHasDimensions = e => !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length),
                _ = {
                    w: 0,
                    h: 0
                },
                getElmWidthHeightProperty = (e, t) => t ? {
                    w: t[`${e}Width`],
                    h: t[`${e}Height`]
                } : _,
                getWindowSize = e => getElmWidthHeightProperty("inner", e || d),
                B = bind(getElmWidthHeightProperty, "offset"),
                j = bind(getElmWidthHeightProperty, "client"),
                U = bind(getElmWidthHeightProperty, "scroll"),
                getFractionalSize = e => {
                    let t = parseFloat(getStyles(e, z)) || 0,
                        r = parseFloat(getStyles(e, R)) || 0;
                    return {
                        w: t - v(t),
                        h: r - v(r)
                    }
                },
                getBoundingClientRect = e => e.getBoundingClientRect(),
                hasDimensions = e => !!e && elementHasDimensions(e),
                domRectHasDimensions = e => !!(e && (e[R] || e[z])),
                domRectAppeared = (e, t) => {
                    let r = domRectHasDimensions(e),
                        l = domRectHasDimensions(t);
                    return !l && r
                },
                removeEventListener = (e, t, r, l) => {
                    each(getDomTokensArray(t), t => {
                        e && e.removeEventListener(t, r, l)
                    })
                },
                addEventListener = (e, t, r, l) => {
                    var a;
                    let i = null == (a = l && l.I) || a,
                        o = l && l.A || !1,
                        c = l && l.T || !1,
                        d = {
                            passive: i,
                            capture: o
                        };
                    return bind(runEachAndClear, getDomTokensArray(t).map(t => {
                        let l = c ? a => {
                            removeEventListener(e, t, l, o), r && r(a)
                        } : r;
                        return e && e.addEventListener(t, l, d), bind(removeEventListener, e, t, l, o)
                    }))
                },
                stopPropagation = e => e.stopPropagation(),
                preventDefault = e => e.preventDefault(),
                stopAndPrevent = e => stopPropagation(e) || preventDefault(e),
                scrollElementTo = (e, t) => {
                    let {
                        x: r,
                        y: l
                    } = isNumber(t) ? {
                        x: t,
                        y: t
                    } : t || {};
                    isNumber(r) && (e.scrollLeft = r), isNumber(l) && (e.scrollTop = l)
                },
                getElementScroll = e => ({
                    x: e.scrollLeft,
                    y: e.scrollTop
                }),
                getZeroScrollCoordinates = () => ({
                    D: {
                        x: 0,
                        y: 0
                    },
                    M: {
                        x: 0,
                        y: 0
                    }
                }),
                sanitizeScrollCoordinates = (e, t) => {
                    let {
                        D: r,
                        M: l
                    } = e, {
                        w: a,
                        h: i
                    } = t, sanitizeAxis = (e, t, r) => {
                        let l = b(e) * r,
                            a = b(t) * r;
                        if (l === a) {
                            let r = y(e),
                                i = y(t);
                            a = r > i ? 0 : a, l = r < i ? 0 : l
                        }
                        return [(l = l === a ? 0 : l) + 0, a + 0]
                    }, [o, c] = sanitizeAxis(r.x, l.x, a), [d, p] = sanitizeAxis(r.y, l.y, i);
                    return {
                        D: {
                            x: o,
                            y: d
                        },
                        M: {
                            x: c,
                            y: p
                        }
                    }
                },
                isDefaultDirectionScrollCoordinates = ({
                    D: e,
                    M: t
                }) => {
                    var r, l, a, i;
                    return {
                        x: (r = e.x, l = t.x, 0 === r && r <= l),
                        y: (a = e.y, i = t.y, 0 === a && a <= i)
                    }
                },
                getScrollCoordinatesPercent = ({
                    D: e,
                    M: t
                }, r) => {
                    let getAxis = (e, t, r) => capNumber(0, 1, (e - r) / (e - t) || 0);
                    return {
                        x: getAxis(e.x, t.x, r.x),
                        y: getAxis(e.y, t.y, r.y)
                    }
                },
                focusElement = e => {
                    e && e.focus && e.focus({
                        preventScroll: !0,
                        focusVisible: !1
                    })
                },
                manageListener = (e, t) => {
                    each(createOrKeepArray(t), e)
                },
                createEventListenerHub = e => {
                    let t = new Map,
                        removeEvent = (e, r) => {
                            if (e) {
                                let l = t.get(e);
                                manageListener(e => {
                                    l && l[e ? "delete" : "clear"](e)
                                }, r)
                            } else t.forEach(e => {
                                e.clear()
                            }), t.clear()
                        },
                        addEvent = (e, r) => {
                            if (isString(e)) {
                                let l = t.get(e) || new Set;
                                return t.set(e, l), manageListener(e => {
                                    isFunction(e) && l.add(e)
                                }, r), bind(removeEvent, e, r)
                            }
                            isBoolean(r) && r && removeEvent();
                            let l = keys(e),
                                a = [];
                            return each(l, t => {
                                let r = e[t];
                                r && push(a, addEvent(t, r))
                            }), bind(runEachAndClear, a)
                        };
                    return addEvent(e || {}), [addEvent, removeEvent, (e, r) => {
                        each(from(t.get(e)), e => {
                            r && !isEmptyArray(r) ? e.apply(0, r) : e()
                        })
                    }]
                },
                q = {},
                W = {},
                addPlugins = e => {
                    each(e, e => each(e, (t, r) => {
                        q[r] = e[r]
                    }))
                },
                registerPluginModuleInstances = (e, t, r) => keys(e).map(l => {
                    let {
                        static: a,
                        instance: i
                    } = e[l], [o, c, d] = r || [], p = r ? i : a;
                    if (p) {
                        let e = r ? p(o, c, t) : p(t);
                        return (d || W)[l] = e
                    }
                }),
                getStaticPluginModuleInstance = e => W[e],
                Z = "data-overlayscrollbars",
                Y = "os-environment",
                K = `${Y}-scrollbar-hidden`,
                X = `${Z}-initialize`,
                G = "noClipping",
                Q = `${Z}-body`,
                J = `${Z}-viewport`,
                ee = "measuring",
                et = "scrollbarHidden",
                er = `${Z}-padding`,
                en = `${Z}-content`,
                el = "os-size-observer",
                ea = `${el}-appear`,
                ei = `${el}-listener`,
                es = "os-scrollbar",
                eo = `${es}-rtl`,
                ec = `${es}-horizontal`,
                ed = `${es}-vertical`,
                eu = `${es}-track`,
                ep = `${es}-handle`,
                em = `${es}-visible`,
                eg = `${es}-cornerless`,
                ev = `${es}-interaction`,
                ey = `${es}-unusable`,
                eb = `${es}-auto-hide`,
                eh = `${eb}-hidden`,
                ef = `${es}-wheel`,
                eS = `${eu}-interactive`,
                eC = `${ep}-interactive`,
                getShowNativeOverlaidScrollbars = (e, t) => {
                    let {
                        k: r
                    } = t, [l, a] = e("showNativeOverlaidScrollbars");
                    return [l && r.x && r.y, a]
                },
                overflowIsVisible = e => 0 === e.indexOf(F),
                overflowBehaviorToOverflowStyle = e => e.replace(`${F}-`, ""),
                overflowCssValueToOverflowStyle = (e, t) => {
                    if ("auto" === e) return t ? V : N;
                    let r = e || N;
                    return [N, V, F].includes(r) ? r : N
                },
                getElementOverflowStyle = (e, t) => {
                    let {
                        overflowX: r,
                        overflowY: l
                    } = getStyles(e, [I, $]);
                    return {
                        x: overflowCssValueToOverflowStyle(r, t.x),
                        y: overflowCssValueToOverflowStyle(l, t.y)
                    }
                },
                eE = "__osScrollbarsHidingPlugin",
                opsStringify = e => JSON.stringify(e, (e, t) => {
                    if (isFunction(t)) throw 0;
                    return t
                }),
                getPropByPath = (e, t) => e ? `${t}`.split(".").reduce((e, t) => e && overlayscrollbars_hasOwnProperty(e, t) ? e[t] : void 0, e) : void 0,
                eA = [33, 99],
                ew = [222, 666, !0],
                eO = {
                    paddingAbsolute: !1,
                    showNativeOverlaidScrollbars: !1,
                    update: {
                        elementEvents: [
                            ["img", "load"]
                        ],
                        debounce: {
                            mutation: [0, 33],
                            resize: null,
                            event: eA,
                            env: ew
                        },
                        attributes: null,
                        ignoreMutation: null,
                        flowDirectionStyles: null
                    },
                    overflow: {
                        x: "scroll",
                        y: "scroll"
                    },
                    scrollbars: {
                        theme: "os-theme-dark",
                        visibility: "auto",
                        autoHide: "never",
                        autoHideDelay: 1300,
                        autoHideSuspend: !1,
                        dragScroll: !0,
                        clickScroll: !1,
                        pointers: ["mouse", "touch", "pen"]
                    }
                },
                getOptionsDiff = (e, t) => {
                    let r = {},
                        l = concat(keys(t), keys(e));
                    return each(l, l => {
                        let a = e[l],
                            i = t[l];
                        if (isObject(a) && isObject(i)) assignDeep(r[l] = {}, getOptionsDiff(a, i)), isEmptyObject(r[l]) && delete r[l];
                        else if (overlayscrollbars_hasOwnProperty(t, l) && i !== a) {
                            let e = !0;
                            if (isArray(a) || isArray(i)) try {
                                opsStringify(a) === opsStringify(i) && (e = !1)
                            } catch (e) {}
                            e && (r[l] = i)
                        }
                    }), r
                },
                createOptionCheck = (e, t, r) => l => [getPropByPath(e, l), r || void 0 !== getPropByPath(t, l)],
                getNonce = () => a,
                createEnvironment = () => {
                    let getNativeScrollbarSize = (e, t, r) => {
                            appendChildren(document.body, e), appendChildren(document.body, e);
                            let l = j(e),
                                a = B(e),
                                i = getFractionalSize(t);
                            return r && removeElements(e), {
                                x: a.h - l.h + i.h,
                                y: a.w - l.w + i.w
                            }
                        },
                        e = `.${Y}{scroll-behavior:auto!important;position:fixed;opacity:0;visibility:hidden;overflow:scroll;height:200px;width:200px;z-index:-1}.${Y} div{width:200%;height:200%;margin:10px 0}.${K}{scrollbar-width:none!important}.${K}::-webkit-scrollbar,.${K}::-webkit-scrollbar-corner{appearance:none!important;display:none!important;width:0!important;height:0!important}`,
                        t = createDOM(`<div class="${Y}"><div></div><style>${e}</style></div>`),
                        r = t[0],
                        l = r.firstChild,
                        a = r.lastChild,
                        i = getNonce();
                    i && (a.nonce = i);
                    let [o, , c] = createEventListenerHub(), [p, g] = createCache({
                        o: getNativeScrollbarSize(r, l),
                        i: equalXY
                    }, bind(getNativeScrollbarSize, r, l, !0)), [v] = g(), y = (e => {
                        let t = !1,
                            r = addClass(e, K);
                        try {
                            t = "none" === getStyles(e, "scrollbar-width") || "none" === getStyles(e, "display", "::-webkit-scrollbar")
                        } catch (e) {}
                        return r(), t
                    })(r), b = {
                        x: 0 === v.x,
                        y: 0 === v.y
                    }, h = {
                        elements: {
                            host: null,
                            padding: !y,
                            viewport: e => y && isBodyElement(e) && e,
                            content: !1
                        },
                        scrollbars: {
                            slot: !0
                        },
                        cancel: {
                            nativeScrollbarsOverlaid: !1,
                            body: null
                        }
                    }, S = assignDeep({}, eO), C = bind(assignDeep, {}, S), E = bind(assignDeep, {}, h), A = {
                        P: v,
                        k: b,
                        U: y,
                        J: !!x,
                        G: bind(o, "r"),
                        K: E,
                        Z: e => assignDeep(h, e) && E(),
                        tt: C,
                        nt: e => assignDeep(S, e) && C(),
                        ot: assignDeep({}, h),
                        st: assignDeep({}, S)
                    };
                    if (removeAttrs(r, "style"), removeElements(r), addEventListener(d, "resize", () => {
                            c("r", [])
                        }), isFunction(d.matchMedia) && !y && (!b.x || !b.y)) {
                        let addZoomListener = e => {
                            let t = d.matchMedia(`(resolution: ${d.devicePixelRatio}dppx)`);
                            addEventListener(t, "change", () => {
                                e(), addZoomListener(e)
                            }, {
                                T: !0
                            })
                        };
                        addZoomListener(() => {
                            let [e, t] = p();
                            assignDeep(A.P, e), c("r", [t])
                        })
                    }
                    return A
                },
                getEnvironment = () => (i || (i = createEnvironment()), i),
                createEventContentChange = (e, t, r) => {
                    let l = !1,
                        a = !!r && new WeakMap,
                        updateElements = i => {
                            if (a && r) {
                                let o = r.map(t => {
                                    let [r, l] = t || [], a = l && r ? (i || find)(r, e) : [];
                                    return [a, l]
                                });
                                each(o, r => each(r[0], i => {
                                    let o = r[1],
                                        c = a.get(i) || [],
                                        d = e.contains(i);
                                    if (d && o) {
                                        let e = addEventListener(i, o, r => {
                                            l ? (e(), a.delete(i)) : t(r)
                                        });
                                        a.set(i, push(c, e))
                                    } else runEachAndClear(c), a.delete(i)
                                }))
                            }
                        };
                    return updateElements(), [() => {
                        l = !0
                    }, updateElements]
                },
                createDOMObserver = (e, t, r, l) => {
                    let a = !1,
                        {
                            et: i,
                            ct: o,
                            rt: c,
                            it: d,
                            lt: p,
                            ut: g
                        } = l || {},
                        [v, y] = createEventContentChange(e, () => a && r(!0), c),
                        b = o || [],
                        h = concat(i || [], b),
                        observerCallback = (a, i) => {
                            if (!isEmptyArray(i)) {
                                let o = p || noop,
                                    c = g || noop,
                                    v = [],
                                    h = [],
                                    S = !1,
                                    C = !1;
                                if (each(i, r => {
                                        let {
                                            attributeName: a,
                                            target: i,
                                            type: p,
                                            oldValue: g,
                                            addedNodes: y,
                                            removedNodes: E
                                        } = r, A = "attributes" === p, w = e === i, O = A && a, x = O && getAttr(i, a || ""), D = isString(x) ? x : null, T = O && g !== D, L = inArray(b, a) && T;
                                        if (t && ("childList" === p || !w)) {
                                            let t = A && T,
                                                p = t && d && is(i, d),
                                                b = p ? !o(i, a, g, D) : !A || t,
                                                h = b && !c(r, !!p, e, l);
                                            each(y, e => push(v, e)), each(E, e => push(v, e)), C = C || h
                                        }!t && w && T && !o(i, a, g, D) && (push(h, a), S = S || L)
                                    }), y(e => deduplicateArray(v).reduce((t, r) => (push(t, find(e, r)), is(r, e) ? push(t, r) : t), [])), t) return !a && C && r(!1), [!1];
                                if (!isEmptyArray(h) || S) {
                                    let e = [deduplicateArray(h), S];
                                    return a || r.apply(0, e), e
                                }
                            }
                        },
                        S = new A(bind(observerCallback, !1));
                    return [() => (S.observe(e, {
                        attributes: !0,
                        attributeOldValue: !0,
                        attributeFilter: h,
                        subtree: t,
                        childList: t,
                        characterData: t
                    }), a = !0, () => {
                        a && (v(), S.disconnect(), a = !1)
                    }), () => {
                        if (a) return observerCallback(!0, S.takeRecords())
                    }]
                },
                ex = null,
                createSizeObserver = (e, t, r) => {
                    let {
                        ft: l
                    } = r || {}, a = getStaticPluginModuleInstance("__osSizeObserverPlugin"), [i] = createCache({
                        o: !1,
                        u: !0
                    });
                    return () => {
                        let r = [],
                            o = createDOM(`<div class="${el}"><div class="${ei}"></div></div>`),
                            c = o[0],
                            d = c.firstChild,
                            onSizeChangedCallbackProxy = e => {
                                let r = isArray(e) && !isEmptyArray(e),
                                    l = !1,
                                    a = !1;
                                if (r) {
                                    let t = e[0],
                                        [r, , o] = i(t.contentRect),
                                        c = domRectHasDimensions(r);
                                    l = !(a = domRectAppeared(r, o)) && !c
                                } else a = !0 === e;
                                l || t({
                                    _t: !0,
                                    ft: a
                                })
                            };
                        if (O) {
                            if (!isBoolean(ex)) {
                                let t = new O(noop);
                                t.observe(e, {
                                    get box() {
                                        ex = !0
                                    }
                                }), ex = ex || !1, t.disconnect()
                            }
                            let t = debounce(onSizeChangedCallbackProxy, {
                                    p: 0,
                                    v: 0
                                }),
                                resizeObserverCallback = e => t(e),
                                l = new O(resizeObserverCallback);
                            if (l.observe(ex ? e : d), push(r, [() => {
                                    l.disconnect()
                                }, !ex && appendChildren(e, c)]), ex) {
                                let t = new O(resizeObserverCallback);
                                t.observe(e, {
                                    box: "border-box"
                                }), push(r, () => t.disconnect())
                            }
                        } else {
                            if (!a) return noop;
                            let [t, i] = a(d, onSizeChangedCallbackProxy, l);
                            push(r, concat([addClass(c, ea), addEventListener(c, "animationstart", t), appendChildren(e, c)], i))
                        }
                        return bind(runEachAndClear, r)
                    }
                },
                createTrinsicObserver = (e, t) => {
                    let r;
                    let isHeightIntrinsic = e => 0 === e.h || e.isIntersecting || e.intersectionRatio > 0,
                        l = createDiv("os-trinsic-observer"),
                        [a] = createCache({
                            o: !1
                        }),
                        triggerOnTrinsicChangedCallback = (e, r) => {
                            if (e) {
                                let l = a(isHeightIntrinsic(e)),
                                    [, i] = l;
                                return i && !r && t(l) && [l]
                            }
                        },
                        intersectionObserverCallback = (e, t) => triggerOnTrinsicChangedCallback(t.pop(), e);
                    return [() => {
                        let t = [];
                        if (w)(r = new w(bind(intersectionObserverCallback, !1), {
                            root: e
                        })).observe(l), push(t, () => {
                            r.disconnect()
                        });
                        else {
                            let onSizeChanged = () => {
                                let e = B(l);
                                triggerOnTrinsicChangedCallback(e)
                            };
                            push(t, createSizeObserver(l, onSizeChanged)()), onSizeChanged()
                        }
                        return bind(runEachAndClear, push(t, appendChildren(e, l)))
                    }, () => r && intersectionObserverCallback(!0, r.takeRecords())]
                },
                createObserversSetup = (e, t, r, l) => {
                    let a, i, o, c, d, p, g, v;
                    let y = `[${Z}]`,
                        b = `[${J}]`,
                        h = ["id", "class", "style", "open", "wrap", "cols", "rows"],
                        {
                            dt: S,
                            vt: C,
                            L: E,
                            gt: A,
                            ht: w,
                            V: x,
                            bt: D,
                            wt: T,
                            yt: L,
                            St: k
                        } = e,
                        getDirectionIsRTL = e => "rtl" === getStyles(e, "direction"),
                        P = {
                            Ot: !1,
                            B: getDirectionIsRTL(S)
                        },
                        M = getEnvironment(),
                        H = getStaticPluginModuleInstance(eE),
                        [I] = createCache({
                            i: equalWH,
                            o: {
                                w: 0,
                                h: 0
                            }
                        }, () => {
                            let l = H && H.R(e, t, P, M, r).Y,
                                a = !(D && x) && hasAttrClass(C, Z, G),
                                i = !x && T("arrange"),
                                o = i && getElementScroll(A),
                                c = o && k(),
                                d = L(ee, a),
                                p = i && l && l(),
                                g = U(E),
                                v = getFractionalSize(E);
                            return p && p(), scrollElementTo(A, o), c && c(), a && d(), {
                                w: g.w + v.w,
                                h: g.h + v.h
                            }
                        }),
                        $ = (() => {
                            let e, t, r;
                            let a = debounce(l, {
                                    p: () => e,
                                    v: () => t,
                                    S: () => r,
                                    m(e, t) {
                                        let [r] = e, [l] = t;
                                        return [concat(keys(r), keys(l)).reduce((e, t) => (e[t] = r[t] || l[t], e), {})]
                                    }
                                }),
                                fn = (l, i) => {
                                    if (isArray(i)) {
                                        let [l, a, o] = i;
                                        e = l, t = a, r = o
                                    } else e = !!isNumber(i) && i, t = !1, r = !1;
                                    a(l)
                                };
                            return fn.O = a.O, fn
                        })(),
                        setDirection = e => {
                            let t = getDirectionIsRTL(S);
                            assignDeep(e, {
                                Ct: v !== t
                            }), assignDeep(P, {
                                B: t
                            }), v = t
                        },
                        onTrinsicChanged = (e, t) => {
                            let [r, a] = e, i = {
                                $t: a
                            };
                            return assignDeep(P, {
                                Ot: r
                            }), t || l(i), i
                        },
                        onSizeChanged = ({
                            _t: e,
                            ft: t
                        }) => {
                            let r = t ? l : $,
                                a = {
                                    _t: e || t,
                                    ft: t
                                };
                            setDirection(a), r(a, i)
                        },
                        onContentMutation = (e, t) => {
                            let [, r] = I(), l = {
                                xt: r
                            };
                            return setDirection(l), r && !t && $(l, e ? o : a), l
                        },
                        onHostMutation = (e, t, r) => {
                            let l = {
                                Ht: t
                            };
                            return setDirection(l), t && !r && $(l, a), l
                        },
                        [z, R] = w ? createTrinsicObserver(C, onTrinsicChanged) : [],
                        F = !x && createSizeObserver(C, onSizeChanged, {
                            ft: !0
                        }),
                        [N, V] = createDOMObserver(C, !1, onHostMutation, {
                            ct: h,
                            et: h
                        }),
                        _ = x && O && new O(e => {
                            let t = e[e.length - 1].contentRect;
                            onSizeChanged({
                                _t: !0,
                                ft: domRectAppeared(t, g)
                            }), g = t
                        });
                    return [() => {
                        _ && _.observe(C);
                        let e = F && F(),
                            t = z && z(),
                            r = N(),
                            l = M.G(e => {
                                let [, t] = I();
                                $({
                                    Et: e,
                                    xt: t,
                                    _t: D
                                }, c)
                            });
                        return () => {
                            _ && _.disconnect(), e && e(), t && t(), p && p(), r(), l()
                        }
                    }, ({
                        zt: e,
                        It: t,
                        At: r
                    }) => {
                        let l = {},
                            [g] = e("update.ignoreMutation"),
                            [v, S] = e("update.attributes"),
                            [C, A] = e("update.elementEvents"),
                            [O, D] = e("update.debounce"),
                            T = t || r,
                            ignoreMutationFromOptions = e => isFunction(g) && g(e);
                        if (A || S) {
                            d && d(), p && p();
                            let [e, t] = createDOMObserver(w || E, !0, onContentMutation, {
                                et: concat(h, v || []),
                                rt: C,
                                it: y,
                                ut: (e, t) => {
                                    let {
                                        target: r,
                                        attributeName: l
                                    } = e, a = !t && !!l && !x && liesBetween(r, y, b);
                                    return a || !!closest(r, `.${es}`) || !!ignoreMutationFromOptions(e)
                                }
                            });
                            p = e(), d = t
                        }
                        if (D && ($.O(), isArray(O) || isNumber(O) ? (a = O, i = !1, o = eA, c = ew) : isPlainObject(O) ? (a = O.mutation, i = O.resize, o = O.event, c = O.env) : (a = !1, i = !1, o = !1, c = !1)), T) {
                            let e = V(),
                                t = R && R(),
                                r = d && d();
                            e && assignDeep(l, onHostMutation(e[0], e[1], T)), t && assignDeep(l, onTrinsicChanged(t[0], T)), r && assignDeep(l, onContentMutation(r[0], T))
                        }
                        return setDirection(l), l
                    }, P]
                },
                resolveInitialization = (e, t) => isFunction(t) ? t.apply(0, e) : t,
                staticInitializationElement = (e, t, r, l) => {
                    let a = isUndefined(l) ? r : l,
                        i = resolveInitialization(e, a);
                    return i || t.apply(0, e)
                },
                dynamicInitializationElement = (e, t, r, l) => {
                    let a = isUndefined(l) ? r : l,
                        i = resolveInitialization(e, a);
                    return !!i && (isHTMLElement(i) ? i : t.apply(0, e))
                },
                cancelInitialization = (e, t) => {
                    let {
                        nativeScrollbarsOverlaid: r,
                        body: l
                    } = t || {}, {
                        k: a,
                        U: i,
                        K: o
                    } = getEnvironment(), {
                        nativeScrollbarsOverlaid: c,
                        body: d
                    } = o().cancel, p = isUndefined(l) ? d : l, g = (a.x || a.y) && (null != r ? r : c), v = e && (isNull(p) ? !i : p);
                    return !!g || !!v
                },
                createScrollbarsSetupElements = (e, t, r, l) => {
                    let {
                        K: a
                    } = getEnvironment(), {
                        scrollbars: i
                    } = a(), {
                        slot: o
                    } = i, {
                        dt: c,
                        vt: d,
                        L: p,
                        Tt: g,
                        gt: v,
                        bt: y,
                        V: b
                    } = t, {
                        scrollbars: h
                    } = g ? {} : e, {
                        slot: S
                    } = h || {}, C = [], E = [], A = [], w = dynamicInitializationElement([c, d, p], () => b && y ? c : d, o, S), initScrollTimeline = e => {
                        if (x) {
                            let t = null,
                                l = [],
                                a = new x({
                                    source: v,
                                    axis: e
                                }),
                                cancelAnimation = () => {
                                    t && t.cancel(), t = null
                                };
                            return {
                                kt: i => {
                                    let {
                                        Dt: o
                                    } = r, c = isDefaultDirectionScrollCoordinates(o)[e], d = "x" === e, p = [getTrasformTranslateValue(0, d), getTrasformTranslateValue(`calc(-100% + 100cq${d?"w":"h"})`, d)], g = c ? p : p.reverse();
                                    return l[0] === g[0] && l[1] === g[1] || (l = g, cancelAnimation(), t = i.Mt.animate({
                                        clear: ["left"],
                                        transform: g
                                    }, {
                                        timeline: a
                                    })), cancelAnimation
                                }
                            }
                        }
                    }, O = {
                        x: initScrollTimeline("x"),
                        y: initScrollTimeline("y")
                    }, getViewportPercent = () => {
                        let {
                            Rt: e,
                            Vt: t
                        } = r, getAxisValue = (e, t) => capNumber(0, 1, e / (e + t) || 0);
                        return {
                            x: getAxisValue(t.x, e.x),
                            y: getAxisValue(t.y, e.y)
                        }
                    }, scrollbarStructureAddRemoveClass = (e, t, r) => {
                        let l = r ? addClass : removeClass;
                        each(e, e => {
                            l(e.Lt, t)
                        })
                    }, scrollbarStyle = (e, t) => {
                        each(e, e => {
                            let [r, l] = t(e);
                            setStyles(r, l)
                        })
                    }, scrollbarsAddRemoveClass = (e, t, r) => {
                        let l = isBoolean(r),
                            a = !l || r,
                            i = !l || !r;
                        a && scrollbarStructureAddRemoveClass(E, e, t), i && scrollbarStructureAddRemoveClass(A, e, t)
                    }, generateScrollbarDOM = e => {
                        let t = e ? "x" : "y",
                            r = e ? ec : ed,
                            a = createDiv(`${es} ${r}`),
                            i = createDiv(eu),
                            o = createDiv(ep),
                            c = {
                                Lt: a,
                                Ut: i,
                                Mt: o
                            },
                            d = O[t];
                        return push(e ? E : A, c), push(C, [appendChildren(a, i), appendChildren(i, o), bind(removeElements, a), d && d.kt(c), l(c, scrollbarsAddRemoveClass, e)]), c
                    }, D = bind(generateScrollbarDOM, !0), T = bind(generateScrollbarDOM, !1);
                    return D(), T(), [{
                        Pt: () => {
                            let e = getViewportPercent(),
                                createScrollbarStyleFn = e => t => [t.Lt, {
                                    "--os-viewport-percent": roundCssNumber(e) + ""
                                }];
                            scrollbarStyle(E, createScrollbarStyleFn(e.x)), scrollbarStyle(A, createScrollbarStyleFn(e.y))
                        },
                        Nt: () => {
                            if (!x) {
                                let {
                                    Dt: e
                                } = r, t = getScrollCoordinatesPercent(e, getElementScroll(v)), createScrollbarStyleFn = e => t => [t.Lt, {
                                    "--os-scroll-percent": roundCssNumber(e) + ""
                                }];
                                scrollbarStyle(E, createScrollbarStyleFn(t.x)), scrollbarStyle(A, createScrollbarStyleFn(t.y))
                            }
                        },
                        qt: () => {
                            let {
                                Dt: e
                            } = r, t = isDefaultDirectionScrollCoordinates(e), createScrollbarStyleFn = e => t => [t.Lt, {
                                "--os-scroll-direction": e ? "0" : "1"
                            }];
                            scrollbarStyle(E, createScrollbarStyleFn(t.x)), scrollbarStyle(A, createScrollbarStyleFn(t.y)), x && (E.forEach(O.x.kt), A.forEach(O.y.kt))
                        },
                        Bt: () => {
                            if (b && !y) {
                                let {
                                    Rt: e,
                                    Dt: t
                                } = r, l = isDefaultDirectionScrollCoordinates(t), a = getScrollCoordinatesPercent(t, getElementScroll(v)), styleScrollbarPosition = t => {
                                    let {
                                        Lt: r
                                    } = t, i = overlayscrollbars_parent(r) === p && r, getTranslateValue = (e, t, r) => {
                                        let l = t * e;
                                        return numberToCssPx(r ? l : -l)
                                    };
                                    return [i, i && {
                                        transform: getTrasformTranslateValue({
                                            x: getTranslateValue(a.x, e.x, l.x),
                                            y: getTranslateValue(a.y, e.y, l.y)
                                        })
                                    }]
                                };
                                scrollbarStyle(E, styleScrollbarPosition), scrollbarStyle(A, styleScrollbarPosition)
                            }
                        },
                        Ft: scrollbarsAddRemoveClass,
                        jt: {
                            Xt: E,
                            Yt: D,
                            Wt: bind(scrollbarStyle, E)
                        },
                        Jt: {
                            Xt: A,
                            Yt: T,
                            Wt: bind(scrollbarStyle, A)
                        }
                    }, () => (appendChildren(w, E[0].Lt), appendChildren(w, A[0].Lt), bind(runEachAndClear, C))]
                },
                createScrollbarsSetupEvents = (e, t, r, l) => (a, i, o) => {
                    let {
                        vt: c,
                        L: d,
                        V: p,
                        gt: g,
                        Gt: b,
                        St: h
                    } = t, {
                        Lt: S,
                        Ut: E,
                        Mt: A
                    } = a, [w, O] = selfClearTimeout(333), [x, D] = selfClearTimeout(444), scrollOffsetElementScrollBy = e => {
                        isFunction(g.scrollBy) && g.scrollBy({
                            behavior: "smooth",
                            left: e.x,
                            top: e.y
                        })
                    }, T = !0;
                    return bind(runEachAndClear, [addEventListener(A, "pointermove pointerleave", l), addEventListener(S, "pointerenter", () => {
                        i(ev, !0)
                    }), addEventListener(S, "pointerleave pointercancel", () => {
                        i(ev, !1)
                    }), !p && addEventListener(S, "mousedown", () => {
                        let e = getFocusedElement();
                        (hasAttr(e, J) || hasAttr(e, Z) || e === document.body) && C(bind(focusElement, d), 25)
                    }), addEventListener(S, "wheel", e => {
                        let {
                            deltaX: t,
                            deltaY: r,
                            deltaMode: l
                        } = e;
                        T && 0 === l && overlayscrollbars_parent(S) === c && scrollOffsetElementScrollBy({
                            x: t,
                            y: r
                        }), T = !1, i(ef, !0), w(() => {
                            T = !0, i(ef)
                        }), preventDefault(e)
                    }, {
                        I: !1,
                        A: !0
                    }), addEventListener(S, "pointerdown", () => {
                        let e = addEventListener(b, "click", e => {
                                t(), stopAndPrevent(e)
                            }, {
                                T: !0,
                                A: !0,
                                I: !1
                            }),
                            t = addEventListener(b, "pointerup pointercancel", () => {
                                t(), setTimeout(e, 150)
                            }, {
                                A: !0,
                                I: !0
                            })
                    }, {
                        A: !0,
                        I: !0
                    }), (() => {
                        let t = "pointerup pointercancel lostpointercapture",
                            l = `client${o?"X":"Y"}`,
                            a = o ? z : R,
                            i = o ? "left" : "top",
                            c = o ? "w" : "h",
                            d = o ? "x" : "y",
                            createRelativeHandleMove = (e, t) => l => {
                                let {
                                    Rt: a
                                } = r, i = B(E)[c] - B(A)[c], o = t * l / i * a[d];
                                scrollElementTo(g, {
                                    [d]: e + o
                                })
                            },
                            p = [];
                        return addEventListener(E, "pointerdown", r => {
                            let o = closest(r.target, `.${ep}`) === A,
                                S = o ? A : E,
                                C = e.scrollbars,
                                w = C[o ? "dragScroll" : "clickScroll"],
                                {
                                    button: O,
                                    isPrimary: T,
                                    pointerType: L
                                } = r,
                                {
                                    pointers: k
                                } = C,
                                P = 0 === O && T && w && (k || []).includes(L);
                            if (P) {
                                runEachAndClear(p), D();
                                let e = !o && (r.shiftKey || "instant" === w),
                                    C = bind(getBoundingClientRect, A),
                                    O = bind(getBoundingClientRect, E),
                                    T = v(getBoundingClientRect(g)[a]) / B(g)[c] || 1,
                                    L = createRelativeHandleMove(getElementScroll(g)[d], 1 / T),
                                    k = r[l],
                                    P = C(),
                                    M = O(),
                                    H = P[a],
                                    I = (P || C())[i] - (M || O())[i] + H / 2,
                                    $ = k - M[i],
                                    z = o ? 0 : $ - I,
                                    releasePointerCapture = e => {
                                        runEachAndClear(N), S.releasePointerCapture(e.pointerId)
                                    },
                                    R = o || e,
                                    F = h(),
                                    N = [addEventListener(b, t, releasePointerCapture), addEventListener(b, "selectstart", e => preventDefault(e), {
                                        I: !1
                                    }), addEventListener(E, t, releasePointerCapture), R && addEventListener(E, "pointermove", e => L(z + (e[l] - k))), R && (() => {
                                        let e = getElementScroll(g);
                                        F();
                                        let t = getElementScroll(g),
                                            r = {
                                                x: t.x - e.x,
                                                y: t.y - e.y
                                            };
                                        (y(r.x) > 3 || y(r.y) > 3) && (h(), scrollElementTo(g, e), scrollOffsetElementScrollBy(r), x(F))
                                    })];
                                if (S.setPointerCapture(r.pointerId), e) L(z);
                                else if (!o) {
                                    let e = getStaticPluginModuleInstance("__osClickScrollPlugin");
                                    if (e) {
                                        let t = e(L, z, H, e => {
                                            e ? F() : push(N, F)
                                        });
                                        push(N, t), push(p, bind(t, !0))
                                    }
                                }
                            }
                        })
                    })(), O, D])
                },
                createScrollbarsSetup = (e, t, r, l, a, i) => {
                    let o, c, d, p, g;
                    let v = noop,
                        y = 0,
                        b = ["mouse", "pen"],
                        isHoverablePointerType = e => b.includes(e.pointerType),
                        [h, S] = selfClearTimeout(),
                        [C, E] = selfClearTimeout(100),
                        [A, w] = selfClearTimeout(100),
                        [O, x] = selfClearTimeout(() => y),
                        [D, T] = createScrollbarsSetupElements(e, a, l, createScrollbarsSetupEvents(t, a, l, e => isHoverablePointerType(e) && manageScrollbarsAutoHideInstantInteraction())),
                        {
                            vt: L,
                            Kt: k,
                            bt: P
                        } = a,
                        {
                            Ft: M,
                            Pt: H,
                            Nt: I,
                            qt: $,
                            Bt: z
                        } = D,
                        manageScrollbarsAutoHide = (e, t) => {
                            if (x(), e) M(eh);
                            else {
                                let e = bind(M, eh, !0);
                                y > 0 && !t ? O(e) : e()
                            }
                        },
                        manageScrollbarsAutoHideInstantInteraction = () => {
                            (d ? o : p) || (manageScrollbarsAutoHide(!0), C(() => {
                                manageScrollbarsAutoHide(!1)
                            }))
                        },
                        manageAutoHideSuspension = e => {
                            M(eb, e, !0), M(eb, e, !1)
                        },
                        onHostMouseEnter = e => {
                            isHoverablePointerType(e) && (o = d, d && manageScrollbarsAutoHide(!0))
                        },
                        R = [x, E, w, S, () => v(), addEventListener(L, "pointerover", onHostMouseEnter, {
                            T: !0
                        }), addEventListener(L, "pointerenter", onHostMouseEnter), addEventListener(L, "pointerleave", e => {
                            isHoverablePointerType(e) && (o = !1, d && manageScrollbarsAutoHide(!1))
                        }), addEventListener(L, "pointermove", e => {
                            isHoverablePointerType(e) && c && manageScrollbarsAutoHideInstantInteraction()
                        }), addEventListener(k, "scroll", e => {
                            h(() => {
                                I(), manageScrollbarsAutoHideInstantInteraction()
                            }), i(e), z()
                        })],
                        N = getStaticPluginModuleInstance(eE);
                    return [() => bind(runEachAndClear, push(R, T())), ({
                        zt: e,
                        At: t,
                        Qt: a,
                        Zt: i
                    }) => {
                        let {
                            tn: o,
                            nn: b,
                            sn: h,
                            en: S
                        } = i || {}, {
                            Ct: C,
                            ft: E
                        } = a || {}, {
                            B: w
                        } = r, {
                            k: O,
                            U: x
                        } = getEnvironment(), {
                            cn: D,
                            j: T
                        } = l, [L, R] = e("showNativeOverlaidScrollbars"), [_, B] = e("scrollbars.theme"), [j, U] = e("scrollbars.visibility"), [q, W] = e("scrollbars.autoHide"), [Z, Y] = e("scrollbars.autoHideSuspend"), [K] = e("scrollbars.autoHideDelay"), [X, G] = e("scrollbars.dragScroll"), [Q, J] = e("scrollbars.clickScroll"), [ee, et] = e("overflow"), er = T.x || T.y, en = L && O.x && O.y, el = !x && !N, setScrollbarVisibility = (e, t, r) => {
                            let l = e.includes(V) && (j === F || "auto" === j && t === V);
                            return M(em, l, r), l
                        };
                        if (y = K, E && !t && (Z && er ? (manageAutoHideSuspension(!1), v(), A(() => {
                                v = addEventListener(k, "scroll", bind(manageAutoHideSuspension, !0), {
                                    T: !0
                                })
                            })) : manageAutoHideSuspension(!0)), (R || el) && M("os-theme-none", en || el), B && (M(g), M(_, !0), g = _), Y && !Z && manageAutoHideSuspension(!0), W && (c = "move" === q, d = "leave" === q, manageScrollbarsAutoHide(p = "never" === q, !0)), G && M(eC, X), J && M(eS, !!Q), h || U || et) {
                            let e = setScrollbarVisibility(ee.x, D.x, !0),
                                t = setScrollbarVisibility(ee.y, D.y, !1),
                                r = e && t;
                            M(eg, !r)
                        }(o || b || S || C || t) && (I(), H(), z(), S && $(), M(ey, !T.x, !0), M(ey, !T.y, !1), M(eo, w && !P))
                    }, {}, D]
                },
                createStructureSetupElements = e => {
                    let t = getEnvironment(),
                        {
                            K: r,
                            U: l
                        } = t,
                        {
                            elements: a
                        } = r(),
                        {
                            padding: i,
                            viewport: o,
                            content: c
                        } = a,
                        p = isHTMLElement(e),
                        g = p ? {} : e,
                        {
                            elements: v
                        } = g,
                        {
                            padding: y,
                            viewport: b,
                            content: h
                        } = v || {},
                        S = p ? e : g.target,
                        C = isBodyElement(S),
                        E = S.ownerDocument,
                        A = E.documentElement,
                        getDocumentWindow = () => E.defaultView || d,
                        w = bind(staticInitializationElement, [S]),
                        O = bind(dynamicInitializationElement, [S]),
                        x = bind(createDiv, ""),
                        D = bind(w, x, o),
                        T = bind(O, x, c),
                        L = D(b),
                        k = L === S,
                        P = k && C,
                        M = !k && T(h),
                        H = !k && L === M,
                        z = P ? A : L,
                        R = P ? z : S,
                        F = !k && O(x, i, y),
                        N = !H && M,
                        V = [N, z, F, R].map(e => isHTMLElement(e) && !overlayscrollbars_parent(e) && e),
                        elementIsGenerated = e => e && inArray(V, e),
                        _ = !elementIsGenerated(z) && (e => {
                            let t = B(e),
                                r = U(e),
                                l = getStyles(e, I),
                                a = getStyles(e, $);
                            return r.w - t.w > 0 && !overflowIsVisible(l) || r.h - t.h > 0 && !overflowIsVisible(a)
                        })(z) ? z : S,
                        j = P ? A : z,
                        q = P ? E : z,
                        W = {
                            dt: S,
                            vt: R,
                            L: z,
                            rn: F,
                            ht: N,
                            gt: j,
                            Kt: q,
                            ln: C ? A : _,
                            Gt: E,
                            bt: C,
                            Tt: p,
                            V: k,
                            an: getDocumentWindow,
                            wt: e => hasAttrClass(z, J, e),
                            yt: (e, t) => addRemoveAttrClass(z, J, e, t),
                            St: () => addRemoveAttrClass(j, J, "scrolling", !0)
                        },
                        {
                            dt: Y,
                            vt: K,
                            rn: G,
                            L: ee,
                            ht: el
                        } = W,
                        ea = [() => {
                            removeAttrs(K, [Z, X]), removeAttrs(Y, X), C && removeAttrs(A, [X, Z])
                        }],
                        ei = contents([el, ee, G, K, Y].find(e => e && !elementIsGenerated(e))),
                        es = P ? Y : el || ee,
                        eo = bind(runEachAndClear, ea);
                    return [W, () => {
                        let e = getDocumentWindow(),
                            t = getFocusedElement(),
                            unwrap = e => {
                                appendChildren(overlayscrollbars_parent(e), contents(e)), removeElements(e)
                            },
                            prepareWrapUnwrapFocus = e => addEventListener(e, "focusin focusout focus blur", stopAndPrevent, {
                                A: !0,
                                I: !1
                            }),
                            r = "tabindex",
                            a = getAttr(ee, r),
                            i = prepareWrapUnwrapFocus(t);
                        return setAttrs(K, Z, k ? "" : "host"), setAttrs(G, er, ""), setAttrs(ee, J, ""), setAttrs(el, en, ""), !k && (setAttrs(ee, r, a || "-1"), C && setAttrs(A, Q, "")), appendChildren(es, ei), appendChildren(K, G), appendChildren(G || K, !k && ee), appendChildren(ee, el), push(ea, [i, () => {
                            let e = getFocusedElement(),
                                t = elementIsGenerated(ee),
                                l = t && e === ee ? Y : e,
                                i = prepareWrapUnwrapFocus(l);
                            removeAttrs(G, er), removeAttrs(el, en), removeAttrs(ee, J), C && removeAttrs(A, Q), a ? setAttrs(ee, r, a) : removeAttrs(ee, r), elementIsGenerated(el) && unwrap(el), t && unwrap(ee), elementIsGenerated(G) && unwrap(G), focusElement(l), i()
                        }]), l && !k && (addAttrClass(ee, J, et), push(ea, bind(removeAttrs, ee, J))), focusElement(!k && C && t === Y && e.top === e ? ee : t), i(), ei = 0, eo
                    }, eo]
                },
                createTrinsicUpdateSegment = ({
                    ht: e
                }) => ({
                    Qt: t,
                    un: r,
                    At: l
                }) => {
                    let {
                        $t: a
                    } = t || {}, {
                        Ot: i
                    } = r, o = e && (a || l);
                    o && setStyles(e, {
                        [R]: i && "100%"
                    })
                },
                createPaddingUpdateSegment = ({
                    vt: e,
                    rn: t,
                    L: r,
                    V: l
                }, a) => {
                    let [i, o] = createCache({
                        i: equalTRBL,
                        o: topRightBottomLeft()
                    }, bind(topRightBottomLeft, e, "padding", ""));
                    return ({
                        zt: e,
                        Qt: c,
                        un: d,
                        At: p
                    }) => {
                        let [g, v] = o(p), {
                            U: y
                        } = getEnvironment(), {
                            _t: b,
                            xt: h,
                            Ct: S
                        } = c || {}, {
                            B: C
                        } = d, [E, A] = e("paddingAbsolute"), w = p || h;
                        (b || v || w) && ([g, v] = i(p));
                        let O = !l && (A || S || v);
                        if (O) {
                            let e = !E || !t && !y,
                                l = g.r + g.l,
                                i = g.t + g.b,
                                o = {
                                    [M]: e && !C ? -l : 0,
                                    [H]: e ? -i : 0,
                                    [P]: e && C ? -l : 0,
                                    top: e ? -g.t : 0,
                                    right: e ? C ? -g.r : "auto" : 0,
                                    left: e ? C ? "auto" : -g.l : 0,
                                    [z]: e && `calc(100% + ${l}px)`
                                },
                                c = {
                                    [D]: e ? g.t : 0,
                                    [T]: e ? g.r : 0,
                                    [k]: e ? g.b : 0,
                                    [L]: e ? g.l : 0
                                };
                            setStyles(t || r, o), setStyles(r, c), assignDeep(a, {
                                rn: g,
                                fn: !e,
                                F: t ? c : assignDeep({}, o, c)
                            })
                        }
                        return {
                            _n: O
                        }
                    }
                },
                createOverflowUpdateSegment = (e, t) => {
                    let r = getEnvironment(),
                        {
                            vt: l,
                            rn: a,
                            L: i,
                            V: o,
                            Kt: c,
                            gt: g,
                            bt: v,
                            yt: b,
                            an: h
                        } = e,
                        {
                            U: C
                        } = r,
                        E = v && o,
                        A = bind(p, 0),
                        w = {
                            display: () => !1,
                            direction: e => "ltr" !== e,
                            flexDirection: e => e.endsWith("-reverse"),
                            writingMode: e => "horizontal-tb" !== e
                        },
                        O = keys(w),
                        x = {
                            i: equalWH,
                            o: {
                                w: 0,
                                h: 0
                            }
                        },
                        D = {
                            i: equalXY,
                            o: {}
                        },
                        setMeasuringMode = e => {
                            b(ee, !E && e)
                        },
                        getFlowDirectionStyles = () => getStyles(i, O),
                        getMeasuredScrollCoordinates = (e, t) => {
                            let r = !keys(e).length,
                                l = !t && O.some(t => {
                                    let r = e[t];
                                    return isString(r) && w[t](r)
                                });
                            if (r && !l || !hasDimensions(i)) return {
                                D: {
                                    x: 0,
                                    y: 0
                                },
                                M: {
                                    x: 1,
                                    y: 1
                                }
                            };
                            setMeasuringMode(!0);
                            let a = getElementScroll(g),
                                o = addEventListener(c, V, e => {
                                    let t = getElementScroll(g);
                                    e.isTrusted && t.x === a.x && t.y === a.y && stopPropagation(e)
                                }, {
                                    A: !0,
                                    T: !0
                                }),
                                d = b("noContent", !0);
                            scrollElementTo(g, {
                                x: 0,
                                y: 0
                            }), d();
                            let p = getElementScroll(g),
                                v = U(g);
                            scrollElementTo(g, {
                                x: v.w,
                                y: v.h
                            });
                            let h = getElementScroll(g),
                                C = {
                                    x: h.x - p.x,
                                    y: h.y - p.y
                                };
                            scrollElementTo(g, {
                                x: -v.w,
                                y: -v.h
                            });
                            let E = getElementScroll(g),
                                A = {
                                    x: E.x - p.x,
                                    y: E.y - p.y
                                },
                                x = {
                                    x: y(C.x) >= y(A.x) ? h.x : E.x,
                                    y: y(C.y) >= y(A.y) ? h.y : E.y
                                };
                            return scrollElementTo(g, a), S(() => o()), {
                                D: p,
                                M: x
                            }
                        },
                        getOverflowAmount = (e, t) => {
                            let r = d.devicePixelRatio % 1 != 0 ? 1 : 0,
                                l = {
                                    w: A(e.w - t.w),
                                    h: A(e.h - t.h)
                                };
                            return {
                                w: l.w > r ? l.w : 0,
                                h: l.h > r ? l.h : 0
                            }
                        },
                        getViewportOverflowStyle = (e, t) => {
                            let getAxisOverflowStyle = (e, t, r, l) => {
                                let a = e === F ? N : overflowBehaviorToOverflowStyle(e),
                                    i = overflowIsVisible(e),
                                    o = overflowIsVisible(r);
                                if (!t && !l) return N;
                                if (i && o) return F;
                                if (i) {
                                    let e = t ? F : N;
                                    return t && l ? a : e
                                }
                                let c = o && l ? F : N;
                                return t ? a : c
                            };
                            return {
                                x: getAxisOverflowStyle(t.x, e.x, t.y, e.y),
                                y: getAxisOverflowStyle(t.y, e.y, t.x, e.x)
                            }
                        },
                        setViewportOverflowStyle = e => {
                            let createAllOverflowStyleClassNames = e => [F, N, V].map(t => createViewportOverflowStyleClassName(overflowCssValueToOverflowStyle(t), e)),
                                t = createAllOverflowStyleClassNames(!0).concat(createAllOverflowStyleClassNames()).join(" ");
                            b(t), b(keys(e).map(t => createViewportOverflowStyleClassName(e[t], "x" === t)).join(" "), !0)
                        },
                        [T, L] = createCache(x, bind(getFractionalSize, i)),
                        [k, P] = createCache(x, bind(U, i)),
                        [M, H] = createCache(x),
                        [z] = createCache(D),
                        [R, _] = createCache(x),
                        [B] = createCache(D),
                        [q] = createCache({
                            i: (e, t) => equal(e, t, deduplicateArray(concat(keys(e), keys(t)))),
                            o: {}
                        }),
                        [W, Y] = createCache({
                            i: (e, t) => equalXY(e.D, t.D) && equalXY(e.M, t.M),
                            o: getZeroScrollCoordinates()
                        }),
                        K = getStaticPluginModuleInstance(eE),
                        createViewportOverflowStyleClassName = (e, t) => {
                            let r = t ? I : $;
                            return `${r}${capitalizeFirstLetter(e)}`
                        };
                    return ({
                        zt: o,
                        Qt: c,
                        un: d,
                        At: p
                    }, {
                        _n: g
                    }) => {
                        let {
                            _t: v,
                            Ht: y,
                            xt: S,
                            Ct: w,
                            ft: O,
                            Et: x
                        } = c || {}, D = K && K.R(e, t, d, r, o), {
                            X: I,
                            Y: $,
                            W: F
                        } = D || {}, [N, V] = getShowNativeOverlaidScrollbars(o, r), [U, X] = o("overflow"), Q = overflowIsVisible(U.x), J = overflowIsVisible(U.y), ee = v || g || S || w || x || V, en = L(p), el = P(p), ea = H(p), ei = _(p);
                        if (V && C && b(et, !N), ee) {
                            hasAttrClass(l, Z, G) && setMeasuringMode(!0);
                            let e = $ && $(),
                                [t] = en = T(p),
                                [r] = el = k(p),
                                a = j(i),
                                o = E && getWindowSize(h()),
                                c = {
                                    w: A(r.w + t.w),
                                    h: A(r.h + t.h)
                                },
                                d = {
                                    w: A((o ? o.w : a.w + A(a.w - r.w)) + t.w),
                                    h: A((o ? o.h : a.h + A(a.h - r.h)) + t.h)
                                };
                            e && e(), ei = R(d), ea = M(getOverflowAmount(c, d), p)
                        }
                        let [es, eo] = ei, [ec, ed] = ea, [eu, ep] = el, [em, eg] = en, [ev, ey] = z({
                            x: ec.w > 0,
                            y: ec.h > 0
                        }), eb = Q && J && (ev.x || ev.y) || Q && ev.x && !ev.y || J && ev.y && !ev.x, eh = g || w || x || eg || ep || eo || ed || X || V || ee || y && E, [ef] = o("update.flowDirectionStyles"), [eS, eC] = q(ef ? ef(i) : getFlowDirectionStyles(), p), eE = w || O || eC || ey || p, [eA, ew] = eE ? W(getMeasuredScrollCoordinates(eS, !!ef), p) : Y(), eO = getViewportOverflowStyle(ev, U);
                        setMeasuringMode(!1), eh && (setViewportOverflowStyle(eO), eO = getElementOverflowStyle(i, ev), F && I && (I(eO, eu, em), setStyles(i, F(eO))));
                        let [ex, eD] = B(eO);
                        return addRemoveAttrClass(l, Z, G, eb), addRemoveAttrClass(a, er, G, eb), assignDeep(t, {
                            cn: ex,
                            Vt: {
                                x: es.w,
                                y: es.h
                            },
                            Rt: {
                                x: ec.w,
                                y: ec.h
                            },
                            j: ev,
                            Dt: sanitizeScrollCoordinates(eA, ec)
                        }), {
                            sn: eD,
                            tn: eo,
                            nn: ed,
                            en: ew || ed
                        }
                    }
                },
                createStructureSetup = e => {
                    let [t, r, l] = createStructureSetupElements(e), a = {
                        rn: {
                            t: 0,
                            r: 0,
                            b: 0,
                            l: 0
                        },
                        fn: !1,
                        F: {
                            [M]: 0,
                            [H]: 0,
                            [P]: 0,
                            [D]: 0,
                            [T]: 0,
                            [k]: 0,
                            [L]: 0
                        },
                        Vt: {
                            x: 0,
                            y: 0
                        },
                        Rt: {
                            x: 0,
                            y: 0
                        },
                        cn: {
                            x: N,
                            y: N
                        },
                        j: {
                            x: !1,
                            y: !1
                        },
                        Dt: getZeroScrollCoordinates()
                    }, {
                        dt: i,
                        gt: o,
                        V: c,
                        St: d
                    } = t, {
                        U: p,
                        k: g
                    } = getEnvironment(), v = !p && (g.x || g.y), y = [createTrinsicUpdateSegment(t), createPaddingUpdateSegment(t, a), createOverflowUpdateSegment(t, a)];
                    return [r, e => {
                        let t = {},
                            r = v && getElementScroll(o),
                            l = r && d();
                        return each(y, r => {
                            assignDeep(t, r(e, t) || {})
                        }), scrollElementTo(o, r), l && l(), c || scrollElementTo(i, 0), t
                    }, a, t, l]
                },
                createSetups = (e, t, r, l, a) => {
                    let i = !1,
                        o = createOptionCheck(t, {}),
                        [c, d, p, g, v] = createStructureSetup(e),
                        [y, b, h] = createObserversSetup(g, p, o, e => {
                            update({}, e)
                        }),
                        [S, C, , E] = createScrollbarsSetup(e, t, h, p, g, a),
                        updateHintsAreTruthy = e => keys(e).some(t => !!e[t]),
                        update = (e, a) => {
                            if (r()) return !1;
                            let {
                                dn: o,
                                At: c,
                                It: p,
                                pn: g
                            } = e, v = o || {}, y = !!c || !i, S = {
                                zt: createOptionCheck(t, v, y),
                                dn: v,
                                At: y
                            };
                            if (g) return C(S), !1;
                            let E = a || b(assignDeep({}, S, {
                                    It: p
                                })),
                                A = d(assignDeep({}, S, {
                                    un: h,
                                    Qt: E
                                }));
                            C(assignDeep({}, S, {
                                Qt: E,
                                Zt: A
                            }));
                            let w = updateHintsAreTruthy(E),
                                O = updateHintsAreTruthy(A),
                                x = w || O || !isEmptyObject(v) || y;
                            return i = !0, x && l(e, {
                                Qt: E,
                                Zt: A
                            }), x
                        };
                    return [() => {
                        let {
                            ln: e,
                            gt: t,
                            St: r
                        } = g, l = getElementScroll(e), a = [y(), c(), S()], i = r();
                        return scrollElementTo(t, l), i(), bind(runEachAndClear, a)
                    }, update, () => ({
                        vn: h,
                        gn: p
                    }), {
                        hn: g,
                        bn: E
                    }, v]
                },
                eD = new WeakMap,
                addInstance = (e, t) => {
                    eD.set(e, t)
                },
                removeInstance = e => {
                    eD.delete(e)
                },
                getInstance = e => eD.get(e),
                OverlayScrollbars = (e, t, r) => {
                    let {
                        tt: l
                    } = getEnvironment(), a = isHTMLElement(e), i = a ? e : e.target, o = getInstance(i);
                    if (t && !o) {
                        let o = !1,
                            c = [],
                            d = {},
                            validateOptions = e => {
                                let t = removeUndefinedProperties(e),
                                    r = getStaticPluginModuleInstance("__osOptionsValidationPlugin");
                                return r ? r(t, !0) : t
                            },
                            p = assignDeep({}, l(), validateOptions(t)),
                            [g, v, y] = createEventListenerHub(),
                            [b, h, S] = createEventListenerHub(r),
                            triggerEvent = (e, t) => {
                                S(e, t), y(e, t)
                            },
                            [C, E, A, w, O] = createSetups(e, p, () => o, ({
                                dn: e,
                                At: t
                            }, {
                                Qt: r,
                                Zt: l
                            }) => {
                                let {
                                    _t: a,
                                    Ct: i,
                                    $t: o,
                                    xt: c,
                                    Ht: d,
                                    ft: p
                                } = r, {
                                    tn: g,
                                    nn: v,
                                    sn: y,
                                    en: b
                                } = l;
                                triggerEvent("updated", [x, {
                                    updateHints: {
                                        sizeChanged: !!a,
                                        directionChanged: !!i,
                                        heightIntrinsicChanged: !!o,
                                        overflowEdgeChanged: !!g,
                                        overflowAmountChanged: !!v,
                                        overflowStyleChanged: !!y,
                                        scrollCoordinatesChanged: !!b,
                                        contentMutation: !!c,
                                        hostMutation: !!d,
                                        appear: !!p
                                    },
                                    changedOptions: e || {},
                                    force: !!t
                                }])
                            }, e => triggerEvent("scroll", [x, e])),
                            destroy = e => {
                                removeInstance(i), runEachAndClear(c), o = !0, triggerEvent("destroyed", [x, e]), v(), h()
                            },
                            x = {
                                options(e, t) {
                                    if (e) {
                                        let r = t ? l() : {},
                                            a = getOptionsDiff(p, assignDeep(r, validateOptions(e)));
                                        isEmptyObject(a) || (assignDeep(p, a), E({
                                            dn: a
                                        }))
                                    }
                                    return assignDeep({}, p)
                                },
                                on: b,
                                off: (e, t) => {
                                    e && t && h(e, t)
                                },
                                state() {
                                    let {
                                        vn: e,
                                        gn: t
                                    } = A(), {
                                        B: r
                                    } = e, {
                                        Vt: l,
                                        Rt: a,
                                        cn: i,
                                        j: c,
                                        rn: d,
                                        fn: p,
                                        Dt: g
                                    } = t;
                                    return assignDeep({}, {
                                        overflowEdge: l,
                                        overflowAmount: a,
                                        overflowStyle: i,
                                        hasOverflow: c,
                                        scrollCoordinates: {
                                            start: g.D,
                                            end: g.M
                                        },
                                        padding: d,
                                        paddingAbsolute: p,
                                        directionRTL: r,
                                        destroyed: o
                                    })
                                },
                                elements() {
                                    let {
                                        dt: e,
                                        vt: t,
                                        rn: r,
                                        L: l,
                                        ht: a,
                                        gt: i,
                                        Kt: o
                                    } = w.hn, {
                                        jt: c,
                                        Jt: d
                                    } = w.bn, translateScrollbarStructure = e => {
                                        let {
                                            Mt: t,
                                            Ut: r,
                                            Lt: l
                                        } = e;
                                        return {
                                            scrollbar: l,
                                            track: r,
                                            handle: t
                                        }
                                    }, translateScrollbarsSetupElement = e => {
                                        let {
                                            Xt: t,
                                            Yt: r
                                        } = e, l = translateScrollbarStructure(t[0]);
                                        return assignDeep({}, l, {
                                            clone: () => {
                                                let e = translateScrollbarStructure(r());
                                                return E({
                                                    pn: !0
                                                }), e
                                            }
                                        })
                                    };
                                    return assignDeep({}, {
                                        target: e,
                                        host: t,
                                        padding: r || l,
                                        viewport: l,
                                        content: a || l,
                                        scrollOffsetElement: i,
                                        scrollEventElement: o,
                                        scrollbarHorizontal: translateScrollbarsSetupElement(c),
                                        scrollbarVertical: translateScrollbarsSetupElement(d)
                                    })
                                },
                                update: e => E({
                                    At: e,
                                    It: !0
                                }),
                                destroy: bind(destroy, !1),
                                plugin: e => d[keys(e)[0]]
                            };
                        return (push(c, [O]), addInstance(i, x), registerPluginModuleInstances(q, OverlayScrollbars, [x, g, d]), cancelInitialization(w.hn.bt, !a && e.cancel)) ? destroy(!0) : (push(c, C()), triggerEvent("initialized", [x]), x.update()), x
                    }
                    return o
                };
            OverlayScrollbars.plugin = e => {
                let t = isArray(e),
                    r = t ? e : [e],
                    l = r.map(e => registerPluginModuleInstances(e, OverlayScrollbars)[0]);
                return addPlugins(r), t ? l : l[0]
            }, OverlayScrollbars.valid = e => {
                let t = e && e.elements,
                    r = isFunction(t) && t();
                return isPlainObject(r) && !!getInstance(r.target)
            }, OverlayScrollbars.env = () => {
                let {
                    P: e,
                    k: t,
                    U: r,
                    J: l,
                    ot: a,
                    st: i,
                    K: o,
                    Z: c,
                    tt: d,
                    nt: p
                } = getEnvironment();
                return assignDeep({}, {
                    scrollbarsSize: e,
                    scrollbarsOverlaid: t,
                    scrollbarsHiding: r,
                    scrollTimeline: l,
                    staticDefaultInitialization: a,
                    staticDefaultOptions: i,
                    getDefaultInitialization: o,
                    setDefaultInitialization: c,
                    getDefaultOptions: d,
                    setDefaultOptions: p
                })
            }, OverlayScrollbars.nonce = e => {
                a = e
            }, OverlayScrollbars.trustedTypePolicy = e => {
                l = e
            };
            let overlayscrollbars_react_S = () => {
                    let e, t;
                    if (typeof window > "u") {
                        let n = () => {};
                        return [n, n]
                    }
                    let r = window,
                        l = "function" == typeof r.requestIdleCallback,
                        a = r.requestAnimationFrame,
                        i = r.cancelAnimationFrame,
                        o = l ? r.requestIdleCallback : a,
                        c = l ? r.cancelIdleCallback : i,
                        s = () => {
                            c(e), i(t)
                        };
                    return [(r, i) => {
                        s(), e = o(l ? () => {
                            s(), t = a(r)
                        } : r, "object" == typeof i ? i : {
                            timeout: 2233
                        })
                    }, s]
                },
                overlayscrollbars_react_F = e => {
                    let {
                        options: t,
                        events: r,
                        defer: l
                    } = e || {}, [a, i] = (0, o.useMemo)(overlayscrollbars_react_S, []), c = (0, o.useRef)(null), d = (0, o.useRef)(l), p = (0, o.useRef)(t), g = (0, o.useRef)(r);
                    return (0, o.useEffect)(() => {
                        d.current = l
                    }, [l]), (0, o.useEffect)(() => {
                        let {
                            current: e
                        } = c;
                        p.current = t, OverlayScrollbars.valid(e) && e.options(t || {}, !0)
                    }, [t]), (0, o.useEffect)(() => {
                        let {
                            current: e
                        } = c;
                        g.current = r, OverlayScrollbars.valid(e) && e.on(r || {}, !0)
                    }, [r]), (0, o.useEffect)(() => () => {
                        var e;
                        i(), null == (e = c.current) || e.destroy()
                    }, []), (0, o.useMemo)(() => [e => {
                        let t = c.current;
                        if (OverlayScrollbars.valid(t)) return;
                        let r = d.current,
                            l = p.current || {},
                            i = g.current || {},
                            m = () => c.current = OverlayScrollbars(e, l, i);
                        r ? a(m, r) : m()
                    }, () => c.current], [])
                },
                eT = (0, o.forwardRef)((e, t) => {
                    let {
                        element: r = "div",
                        options: l,
                        events: a,
                        defer: i,
                        children: c,
                        ...d
                    } = e, p = (0, o.useRef)(null), g = (0, o.useRef)(null), [v, y] = overlayscrollbars_react_F({
                        options: l,
                        events: a,
                        defer: i
                    });
                    return (0, o.useEffect)(() => {
                        let {
                            current: e
                        } = p, {
                            current: t
                        } = g;
                        if (e) return v("body" === r ? {
                            target: e,
                            cancel: {
                                body: null
                            }
                        } : {
                            target: e,
                            elements: {
                                viewport: t,
                                content: t
                            }
                        }), () => {
                            var e;
                            return null == (e = y()) ? void 0 : e.destroy()
                        }
                    }, [v, r]), (0, o.useImperativeHandle)(t, () => ({
                        osInstance: y,
                        getElement: () => p.current
                    }), []), o.createElement(r, {
                        "data-overlayscrollbars-initialize": "",
                        ref: p,
                        ...d
                    }, "body" === r ? c : o.createElement("div", {
                        "data-overlayscrollbars-contents": "",
                        ref: g
                    }, c))
                })
        }
    }
]);