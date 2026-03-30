(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3967, 8119], {
        93539: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "AmpStateContext", {
                enumerable: !0,
                get: function() {
                    return i
                }
            });
            var i = n(38754)._(n(67294)).default.createContext({})
        },
        47187: function(e, t) {
            "use strict";

            function isInAmpMode(e) {
                var t = void 0 === e ? {} : e,
                    n = t.ampFirst,
                    i = t.hybrid,
                    o = t.hasQuery;
                return void 0 !== n && n || void 0 !== i && i && void 0 !== o && o
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "isInAmpMode", {
                enumerable: !0,
                get: function() {
                    return isInAmpMode
                }
            })
        },
        62268: function(e, t, n) {
            "use strict";
            var i = n(930);

            function ownKeys(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(e);
                    t && (i = i.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), n.push.apply(n, i)
                }
                return n
            }
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    defaultHead: function() {
                        return _defaultHead
                    },
                    default: function() {
                        return _default2
                    }
                });
            var o = n(38754),
                r = n(61757)._(n(67294)),
                a = o._(n(88959)),
                c = n(93539),
                s = n(95963),
                p = n(47187);

            function _defaultHead(e) {
                void 0 === e && (e = !1);
                var t = [r.default.createElement("meta", {
                    charSet: "utf-8"
                })];
                return e || t.push(r.default.createElement("meta", {
                    name: "viewport",
                    content: "width=device-width"
                })), t
            }

            function onlyReactElement(e, t) {
                return "string" == typeof t || "number" == typeof t ? e : t.type === r.default.Fragment ? e.concat(r.default.Children.toArray(t.props.children).reduce(function(e, t) {
                    return "string" == typeof t || "number" == typeof t ? e : e.concat(t)
                }, [])) : e.concat(t)
            }
            n(29067);
            var u = ["name", "httpEquiv", "charSet", "itemProp"];

            function reduceComponents(e, t) {
                var n, o, a, c, s = t.inAmpMode;
                return e.reduce(onlyReactElement, []).reverse().concat(_defaultHead(s).reverse()).filter((n = new Set, o = new Set, a = new Set, c = {}, function(e) {
                    var t = !0,
                        i = !1;
                    if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                        i = !0;
                        var r = e.key.slice(e.key.indexOf("$") + 1);
                        n.has(r) ? t = !1 : n.add(r)
                    }
                    switch (e.type) {
                        case "title":
                        case "base":
                            o.has(e.type) ? t = !1 : o.add(e.type);
                            break;
                        case "meta":
                            for (var s = 0, p = u.length; s < p; s++) {
                                var l = u[s];
                                if (e.props.hasOwnProperty(l)) {
                                    if ("charSet" === l) a.has(l) ? t = !1 : a.add(l);
                                    else {
                                        var f = e.props[l],
                                            d = c[l] || new Set;
                                        ("name" !== l || !i) && d.has(f) ? t = !1 : (d.add(f), c[l] = d)
                                    }
                                }
                            }
                    }
                    return t
                })).reverse().map(function(e, t) {
                    var n = e.key || t;
                    if (!s && "link" === e.type && e.props.href && ["https://fonts.googleapis.com/css", "https://use.typekit.net/"].some(function(t) {
                            return e.props.href.startsWith(t)
                        })) {
                        var o = function(e) {
                            for (var t = 1; t < arguments.length; t++) {
                                var n = null != arguments[t] ? arguments[t] : {};
                                t % 2 ? ownKeys(Object(n), !0).forEach(function(t) {
                                    i(e, t, n[t])
                                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ownKeys(Object(n)).forEach(function(t) {
                                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                                })
                            }
                            return e
                        }({}, e.props || {});
                        return o["data-href"] = o.href, o.href = void 0, o["data-optimized-fonts"] = !0, r.default.cloneElement(e, o)
                    }
                    return r.default.cloneElement(e, {
                        key: n
                    })
                })
            }
            var _default2 = function(e) {
                var t = e.children,
                    n = (0, r.useContext)(c.AmpStateContext),
                    i = (0, r.useContext)(s.HeadManagerContext);
                return r.default.createElement(a.default, {
                    reduceComponentsToState: reduceComponents,
                    headManager: i,
                    inAmpMode: (0, p.isInAmpMode)(n)
                }, t)
            };
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        88959: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return SideEffect
                }
            });
            var i = n(67294),
                o = i.useLayoutEffect,
                r = i.useEffect;

            function SideEffect(e) {
                var t = e.headManager,
                    n = e.reduceComponentsToState;

                function emitChange() {
                    if (t && t.mountedInstances) {
                        var o = i.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                        t.updateHead(n(o, e))
                    }
                }
                return o(function() {
                    var n;
                    return null == t || null == (n = t.mountedInstances) || n.add(e.children),
                        function() {
                            var n;
                            null == t || null == (n = t.mountedInstances) || n.delete(e.children)
                        }
                }), o(function() {
                    return t && (t._pendingUpdate = emitChange),
                        function() {
                            t && (t._pendingUpdate = emitChange)
                        }
                }), r(function() {
                    return t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null),
                        function() {
                            t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null)
                        }
                }), null
            }
        },
        29067: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "warnOnce", {
                enumerable: !0,
                get: function() {
                    return warnOnce
                }
            });
            var warnOnce = function(e) {}
        },
        60737: function(e, t, n) {
            "use strict";
            n.d(t, {
                H: function() {
                    return SEO
                }
            }), n(67294);
            var i = n(9008),
                o = n.n(i),
                r = n(85893),
                SEO = function(e) {
                    var t = e.title,
                        n = e.description,
                        i = e.canonical,
                        a = e.css,
                        c = e.js,
                        s = e.image;
                    return (0, r.jsxs)(o(), {
                        children: [(0, r.jsx)("title", {
                            children: t
                        }), (0, r.jsx)("meta", {
                            name: "description",
                            content: n
                        }), (0, r.jsx)("meta", {
                            name: "viewport",
                            content: "minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
                        }), (0, r.jsx)("meta", {
                            name: "application-name",
                            content: "PhucLong"
                        }), (0, r.jsx)("meta", {
                            name: "apple-mobile-web-app-capable",
                            content: "yes"
                        }), (0, r.jsx)("meta", {
                            name: "apple-mobile-web-app-status-bar-style",
                            content: "default"
                        }), (0, r.jsx)("meta", {
                            name: "apple-mobile-web-app-title",
                            content: "PhucLong"
                        }), (0, r.jsx)("meta", {
                            name: "description",
                            content: "PhucLong"
                        }), (0, r.jsx)("meta", {
                            name: "format-detection",
                            content: "telephone=no"
                        }), (0, r.jsx)("meta", {
                            name: "mobile-web-app-capable",
                            content: "yes"
                        }), (0, r.jsx)("meta", {
                            name: "msapplication-config",
                            content: "/static/icons/browserconfig.xml"
                        }), (0, r.jsx)("meta", {
                            name: "msapplication-TileColor",
                            content: "#ffffff"
                        }), (0, r.jsx)("meta", {
                            name: "msapplication-TileImage",
                            content: "/ms-icon-144x144.png"
                        }), (0, r.jsx)("meta", {
                            name: "msapplication-tap-highlight",
                            content: "no"
                        }), (0, r.jsx)("meta", {
                            name: "theme-color",
                            content: "#ffffff"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "57x57",
                            href: "/static/icons/apple-icon-57x57.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "60x60",
                            href: "/static/icons/apple-icon-60x60.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "72x72",
                            href: "/static/icons/apple-icon-72x72.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "76x76",
                            href: "/static/icons/apple-icon-76x76.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "114x114",
                            href: "/static/icons/apple-icon-114x114.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "120x120",
                            href: "/static/icons/apple-icon-120x120.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "144x144",
                            href: "/static/icons/apple-icon-144x144.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "152x152",
                            href: "/static/icons/apple-icon-152x152.png"
                        }), (0, r.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "180x180",
                            href: "/static/icons/apple-icon-180x180.png"
                        }), (0, r.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "192x192",
                            href: "/static/icons/android-icon-192x192.png"
                        }), (0, r.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "32x32",
                            href: "/static/icons/favicon-32x32.png"
                        }), (0, r.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "96x96",
                            href: "/static/icons/favicon-96x96.png"
                        }), (0, r.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "16x16",
                            href: "/static/icons/favicon-16x16.png"
                        }), (0, r.jsx)("link", {
                            rel: "manifest",
                            href: "/static/icons/manifest.json"
                        }), (0, r.jsx)("link", {
                            rel: "shortcut icon",
                            href: "/static/icons/favicon.ico"
                        }), (0, r.jsx)("meta", {
                            property: "og:type",
                            content: "website"
                        }), (0, r.jsx)("meta", {
                            name: "og:title",
                            property: "og:title",
                            content: t
                        }), (0, r.jsx)("meta", {
                            name: "og:description",
                            property: "og:description",
                            content: n
                        }), (0, r.jsx)("meta", {
                            property: "og:site_name",
                            content: "phuclong.com.vn"
                        }), (0, r.jsx)("meta", {
                            property: "og:url",
                            content: "".concat(i)
                        }), (0, r.jsx)("meta", {
                            name: "twitter:card",
                            content: "summary"
                        }), (0, r.jsx)("meta", {
                            name: "twitter:title",
                            content: t
                        }), (0, r.jsx)("meta", {
                            name: "twitter:description",
                            content: n
                        }), (0, r.jsx)("meta", {
                            name: "twitter:site",
                            content: "@phuclong"
                        }), (0, r.jsx)("meta", {
                            name: "twitter:creator",
                            content: "@phuclong"
                        }), a && (0, r.jsx)("link", {
                            rel: "stylesheet",
                            href: "".concat(a)
                        }), s ? (0, r.jsx)("meta", {
                            property: "og:image",
                            content: "".concat(s)
                        }) : null, s && (0, r.jsx)("meta", {
                            name: "twitter:image",
                            content: "".concat(s)
                        }), i && (0, r.jsx)("link", {
                            rel: "canonical",
                            href: "".concat(i)
                        }), c && (0, r.jsx)("script", {
                            type: "text/javascript",
                            src: "".concat(c)
                        })]
                    })
                }
        },
        8119: function(e, t, n) {
            "use strict";
            n.d(t, {
                B: function() {
                    return o
                },
                T1: function() {
                    return a
                },
                tU: function() {
                    return i
                },
                xR: function() {
                    return r
                },
                y: function() {
                    return c
                }
            });
            var i = "Kh\xf4ng t\xecm thấy bản ghi n\xe0o!",
                o = "Ph\xfac Long Coffee & Tea",
                r = "Số điện thoại kh\xf4ng đ\xfang. Vui l\xf2ng nhập lại",
                a = "Giao h\xe0ng",
                c = "Đến lấy"
        },
        1600: function(e, t, n) {
            "use strict";
            n.r(t), n(67294);
            var i = n(5152),
                o = n.n(i),
                r = n(11163),
                a = n(60737),
                c = n(8119),
                s = n(9631),
                p = n(85893),
                u = o()(function() {
                    return Promise.all([n.e(6005), n.e(5551), n.e(1141), n.e(1877), n.e(9402), n.e(6886), n.e(6996), n.e(5342), n.e(2869), n.e(6363), n.e(1505), n.e(9594), n.e(2810), n.e(9636)]).then(n.bind(n, 99636))
                }, {
                    ssr: !1,
                    loadableGenerated: {
                        webpack: function() {
                            return [99636]
                        }
                    }
                });
            t.default = function(e) {
                e.data, e.deviceType, (0, r.useRouter)();
                var t = (0, s.TL)(),
                    n = "Danh s\xe1ch cửa h\xe0ng";
                return t({
                    type: "SET_BREAD_CRUMB",
                    payload: {
                        title: n
                    }
                }), (0, p.jsxs)(p.Fragment, {
                    children: [(0, p.jsx)(a.H, {
                        title: n,
                        description: c.B
                    }), (0, p.jsx)(u, {})]
                })
            }
        },
        17605: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/find-store", function() {
                return n(1600)
            }])
        },
        9008: function(e, t, n) {
            e.exports = n(62268)
        }
    },
    function(e) {
        e.O(0, [9774, 2888, 179], function() {
            return e(e.s = 17605)
        }), _N_E = e.O()
    }
]);