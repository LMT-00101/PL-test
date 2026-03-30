(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6770, 3971], {
        59503: function(e, t, o) {
            "use strict";
            o.d(t, {
                Z: function() {
                    return HOCs_withLoadingScreen
                }
            });
            var n = o(59499),
                i = o(92777),
                a = o(82262),
                r = o(10748),
                c = o(45959),
                p = o(63553),
                d = o(37247),
                l = o(67294),
                s = o(83971),
                g = o(85893),
                components_LoaderFullScreen = function(e) {
                    var t = e.open,
                        o = void 0 !== t && t;
                    return (0, l.useEffect)(function() {
                        return o ? document.body.classList.add("lock-body") : document.body.classList.remove("lock-body"),
                            function() {
                                document.body.classList.remove("lock-body")
                            }
                    }, [o]), (0, g.jsx)("div", {
                        className: "loader-full-screen ".concat(o ? "show" : ""),
                        children: (0, g.jsx)(s.Z, {})
                    })
                },
                m = o(73935);

            function ownKeys(e, t) {
                var o = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), o.push.apply(o, n)
                }
                return o
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var o = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(o), !0).forEach(function(t) {
                        (0, n.Z)(e, t, o[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t))
                    })
                }
                return e
            }
            var HOCs_withLoadingScreen = function(e) {
                return function(t) {
                    (0, c.Z)(ComponentWrapped, t);
                    var o, n = (o = function() {
                        if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return !1;
                        if ("function" == typeof Proxy) return !0;
                        try {
                            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
                        } catch (e) {
                            return !1
                        }
                    }(), function() {
                        var e, t = (0, d.Z)(ComponentWrapped);
                        if (o) {
                            var n = (0, d.Z)(this).constructor;
                            e = Reflect.construct(t, arguments, n)
                        } else e = t.apply(this, arguments);
                        return (0, p.Z)(this, e)
                    });

                    function ComponentWrapped(e) {
                        var t;
                        return (0, i.Z)(this, ComponentWrapped), (t = n.call(this, e)).state = {
                            open: !1
                        }, t.showLoading = t.showLoading.bind((0, r.Z)(t)), t.closeLoading = t.closeLoading.bind((0, r.Z)(t)), t
                    }
                    return (0, a.Z)(ComponentWrapped, [{
                        key: "showLoading",
                        value: function() {
                            this.setState({
                                open: !0
                            })
                        }
                    }, {
                        key: "closeLoading",
                        value: function() {
                            this.setState({
                                open: !1
                            })
                        }
                    }, {
                        key: "render",
                        value: function() {
                            return (0, g.jsxs)(l.Fragment, {
                                children: [this.state.open && m.createPortal((0, g.jsx)(components_LoaderFullScreen, {
                                    open: this.state.open
                                }), document.body), (0, g.jsx)(e, _objectSpread(_objectSpread({}, this.props), {}, {
                                    showLoading: this.showLoading,
                                    closeLoading: this.closeLoading
                                }))]
                            })
                        }
                    }]), ComponentWrapped
                }(l.Component)
            }
        },
        60737: function(e, t, o) {
            "use strict";
            o.d(t, {
                H: function() {
                    return SEO
                }
            }), o(67294);
            var n = o(9008),
                i = o.n(n),
                a = o(85893),
                SEO = function(e) {
                    var t = e.title,
                        o = e.description,
                        n = e.canonical,
                        r = e.css,
                        c = e.js,
                        p = e.image;
                    return (0, a.jsxs)(i(), {
                        children: [(0, a.jsx)("title", {
                            children: t
                        }), (0, a.jsx)("meta", {
                            name: "description",
                            content: o
                        }), (0, a.jsx)("meta", {
                            name: "viewport",
                            content: "minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
                        }), (0, a.jsx)("meta", {
                            name: "application-name",
                            content: "PhucLong"
                        }), (0, a.jsx)("meta", {
                            name: "apple-mobile-web-app-capable",
                            content: "yes"
                        }), (0, a.jsx)("meta", {
                            name: "apple-mobile-web-app-status-bar-style",
                            content: "default"
                        }), (0, a.jsx)("meta", {
                            name: "apple-mobile-web-app-title",
                            content: "PhucLong"
                        }), (0, a.jsx)("meta", {
                            name: "description",
                            content: "PhucLong"
                        }), (0, a.jsx)("meta", {
                            name: "format-detection",
                            content: "telephone=no"
                        }), (0, a.jsx)("meta", {
                            name: "mobile-web-app-capable",
                            content: "yes"
                        }), (0, a.jsx)("meta", {
                            name: "msapplication-config",
                            content: "/static/icons/browserconfig.xml"
                        }), (0, a.jsx)("meta", {
                            name: "msapplication-TileColor",
                            content: "#ffffff"
                        }), (0, a.jsx)("meta", {
                            name: "msapplication-TileImage",
                            content: "/ms-icon-144x144.png"
                        }), (0, a.jsx)("meta", {
                            name: "msapplication-tap-highlight",
                            content: "no"
                        }), (0, a.jsx)("meta", {
                            name: "theme-color",
                            content: "#ffffff"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "57x57",
                            href: "/static/icons/apple-icon-57x57.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "60x60",
                            href: "/static/icons/apple-icon-60x60.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "72x72",
                            href: "/static/icons/apple-icon-72x72.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "76x76",
                            href: "/static/icons/apple-icon-76x76.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "114x114",
                            href: "/static/icons/apple-icon-114x114.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "120x120",
                            href: "/static/icons/apple-icon-120x120.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "144x144",
                            href: "/static/icons/apple-icon-144x144.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "152x152",
                            href: "/static/icons/apple-icon-152x152.png"
                        }), (0, a.jsx)("link", {
                            rel: "apple-touch-icon",
                            sizes: "180x180",
                            href: "/static/icons/apple-icon-180x180.png"
                        }), (0, a.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "192x192",
                            href: "/static/icons/android-icon-192x192.png"
                        }), (0, a.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "32x32",
                            href: "/static/icons/favicon-32x32.png"
                        }), (0, a.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "96x96",
                            href: "/static/icons/favicon-96x96.png"
                        }), (0, a.jsx)("link", {
                            rel: "icon",
                            type: "image/png",
                            sizes: "16x16",
                            href: "/static/icons/favicon-16x16.png"
                        }), (0, a.jsx)("link", {
                            rel: "manifest",
                            href: "/static/icons/manifest.json"
                        }), (0, a.jsx)("link", {
                            rel: "shortcut icon",
                            href: "/static/icons/favicon.ico"
                        }), (0, a.jsx)("meta", {
                            property: "og:type",
                            content: "website"
                        }), (0, a.jsx)("meta", {
                            name: "og:title",
                            property: "og:title",
                            content: t
                        }), (0, a.jsx)("meta", {
                            name: "og:description",
                            property: "og:description",
                            content: o
                        }), (0, a.jsx)("meta", {
                            property: "og:site_name",
                            content: "phuclong.com.vn"
                        }), (0, a.jsx)("meta", {
                            property: "og:url",
                            content: "".concat(n)
                        }), (0, a.jsx)("meta", {
                            name: "twitter:card",
                            content: "summary"
                        }), (0, a.jsx)("meta", {
                            name: "twitter:title",
                            content: t
                        }), (0, a.jsx)("meta", {
                            name: "twitter:description",
                            content: o
                        }), (0, a.jsx)("meta", {
                            name: "twitter:site",
                            content: "@phuclong"
                        }), (0, a.jsx)("meta", {
                            name: "twitter:creator",
                            content: "@phuclong"
                        }), r && (0, a.jsx)("link", {
                            rel: "stylesheet",
                            href: "".concat(r)
                        }), p ? (0, a.jsx)("meta", {
                            property: "og:image",
                            content: "".concat(p)
                        }) : null, p && (0, a.jsx)("meta", {
                            name: "twitter:image",
                            content: "".concat(p)
                        }), n && (0, a.jsx)("link", {
                            rel: "canonical",
                            href: "".concat(n)
                        }), c && (0, a.jsx)("script", {
                            type: "text/javascript",
                            src: "".concat(c)
                        })]
                    })
                }
        },
        60376: function(e, t, o) {
            "use strict";
            o.d(t, {
                $5: function() {
                    return m
                },
                D9: function() {
                    return h
                },
                Gx: function() {
                    return s
                },
                Hz: function() {
                    return p
                },
                JV: function() {
                    return d
                },
                Js: function() {
                    return f
                },
                PQ: function() {
                    return c
                },
                ki: function() {
                    return l
                },
                mT: function() {
                    return x
                },
                oi: function() {
                    return g
                }
            });
            var n = o(50066),
                i = o(37947),
                a = o(50056),
                r = o(7863),
                c = n.ZP.div.withConfig({
                    displayName: "category__StyledContainer",
                    componentId: "sc-1fo0ahk-0"
                })(["max-width:1280px;width:100%;padding:15px;margin:0 auto;background-color:", ";position:relative;.breadcrumb{margin:0px;}.product-count{margin:8px 0px;}@media (max-width:990px){width:100%;padding-top:4px;}"], (0, a.R)("colors.white", "#f1f1f1")),
                p = n.ZP.div.withConfig({
                    displayName: "category__StyledContent",
                    componentId: "sc-1fo0ahk-1"
                })(["display:flex;padding-bottom:54px;@media (max-width:990px){width:100%;display:inline-block;}"]),
                d = n.ZP.div.withConfig({
                    displayName: "category__StyledLeftContent",
                    componentId: "sc-1fo0ahk-2"
                })(["width:230px;border:1px solid #eceff1;border-radius:8px;@media (max-width:990px){width:100%;border:none;border-radius:0px;}"]),
                l = n.ZP.div.withConfig({
                    displayName: "category__StyledLeftInnerContent",
                    componentId: "sc-1fo0ahk-3"
                })(["padding:0px;position:sticky;top:98px;"]),
                s = n.ZP.div.withConfig({
                    displayName: "category__StyledRightContent",
                    componentId: "sc-1fo0ahk-4"
                })(["margin-left:24px;width:calc(100% - 230px - 24px);.hide{display:none;}.show{display:block;transition:all 1s linear;}@media (max-width:990px){width:100%;margin-left:0px;}"]),
                g = n.ZP.div.withConfig({
                    displayName: "category__CatalogSearchContainer",
                    componentId: "sc-1fo0ahk-5"
                })(["width:100%;padding:4px 0px;"]);
            n.ZP.div.withConfig({
                displayName: "category__StyledTopFilter",
                componentId: "sc-1fo0ahk-6"
            })(["display:flex;flex-direction:row;padding-left:10px;padding-right:10px;padding-top:0.5rem;.filter-section-item{background:#8080800d;border-radius:2px;font-weight:normal;color:#333;}.filter-section-item.active{background:#fef4f3;color:#d10a00;border:1px solid #d10a00;}"]), n.ZP.div.withConfig({
                displayName: "category__StyledSpacing",
                componentId: "sc-1fo0ahk-7"
            })(["width:15px;"]), n.ZP.header.withConfig({
                displayName: "category__StyledHeader",
                componentId: "sc-1fo0ahk-8"
            })(function(e) {
                return (0, i.ZP)({
                    fontSize: "parent" === e.depth ? ["base"] : ["sm"],
                    fontWeight: "medium",
                    display: "flex",
                    alignItems: "center",
                    marginTop: "0.5rem",
                    marginBottom: "parent" === e.depth ? 12 : 0,
                    color: "parent" === e.depth ? e.open ? "primary.regular" : "text.bold" : e.open ? "primary.regular" : "text.regular",
                    cursor: "pointer",
                    transition: "0.15s ease-in-out",
                    padding: "parent" === e.depth ? "5px 0" : "5px 10px",
                    marginLeft: "child" === e.depth ? "-10px" : null,
                    borderRadius: "child" === e.depth ? "base" : null,
                    backgroundColor: "child" === e.depth ? e.open && "gray.200" : null,
                    ".toggleButton": {
                        color: "text.bold",
                        padding: "0 5px",
                        marginLeft: "auto",
                        height: "auto",
                        transition: "transform 0.3s",
                        transform: e.open ? "rotate(90deg)" : ""
                    },
                    ".categories-order": {
                        display: "none",
                        "@media (max-width: 991px)": {
                            display: "block"
                        }
                    },
                    "&:hover": {
                        color: "primary.regular",
                        ".toggleButton": {
                            color: "primary.regular"
                        }
                    }
                })
            }, {
                outline: 0
            }), n.ZP.span.withConfig({
                displayName: "category__StyledTitle",
                componentId: "sc-1fo0ahk-9"
            })({
                color: "#333",
                fontSize: 14,
                fontWeight: 500,
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                verticalAlign: "middle",
                overflow: "hidden"
            }), (0, n.ZP)(r.q.div).withConfig({
                displayName: "category__Content",
                componentId: "sc-1fo0ahk-10"
            })({
                willChange: "transform, opacity, height",
                borderLeft: 0,
                overflow: "hidden",
                paddingBottom: "10px",
                "@media (max-width: 991px)": {
                    paddingBottom: "0px"
                }
            }), n.ZP.div.withConfig({
                displayName: "category__StyledCollapse",
                componentId: "sc-1fo0ahk-11"
            })(["margin-left:10px;display:flex;flex-direction:column;.title{padding-left:10px;padding-right:10px;text-align:left;color:#333;font-weight:normal;flex-grow:1;}"]), n.ZP.div.withConfig({
                displayName: "category__StyledHeightSpacing",
                componentId: "sc-1fo0ahk-12"
            })(["height:10px;"]), n.ZP.div.withConfig({
                displayName: "category__StyledCollapseBrand",
                componentId: "sc-1fo0ahk-13"
            })(["margin-left:10px;margin-right:10px;display:flex;flex-direction:row;"]), n.ZP.div.withConfig({
                displayName: "category__StyledFilterText",
                componentId: "sc-1fo0ahk-14"
            })(["font-weight:bold;margin-right:10px;line-height:30px;padding-top:4px;padding-bottom:4px;.brand-clear{color:#d10a00;font-weight:500;}"]), n.ZP.div.withConfig({
                displayName: "category__StyledFilterBox",
                componentId: "sc-1fo0ahk-15"
            })(["border:1px solid #bbbbbba6;line-height:30px;padding-left:10px;padding-right:10px;padding-top:4px;padding-bottom:4px;.brand-filter{color:#333;font-weight:500;padding-left:9px;padding-right:2px;}.delete-icon{font-size:8px;color:rgba(0,0,0,0.54);font-style:italic;cursor:pointer;}a:hover{color:#d10a00;}"]), n.ZP.span.withConfig({
                displayName: "category__StyledItalic",
                componentId: "sc-1fo0ahk-16"
            })(["font-style:italic;color:#333;"]), n.ZP.div.withConfig({
                displayName: "category__ContainerModal",
                componentId: "sc-1fo0ahk-17"
            })([""]), n.ZP.div.withConfig({
                displayName: "category__HeaderModal",
                componentId: "sc-1fo0ahk-18"
            })(["text-align:center;font-size:16px;font-weight:700;padding-top:20px;padding-bottom:10px;border-bottom:2px solid #88bbf1;"]), n.ZP.div.withConfig({
                displayName: "category__ContentModal",
                componentId: "sc-1fo0ahk-19"
            })(["padding-left:16px;padding-right:16px;padding-top:15px;padding-bottom:15px;"]), n.ZP.div.withConfig({
                displayName: "category__StyledIconList",
                componentId: "sc-1fo0ahk-20"
            })(["padding-right:10px;padding-top:5px;display:flex;flex-direction:row;"]);
            var m = n.ZP.div.withConfig({
                displayName: "category__TopLeftFilterContainer",
                componentId: "sc-1fo0ahk-21"
            })(["padding:16px;.item{a{color:#333;&:hover{text-decoration:underline;}}&.active{> div > a{color:#006f3c;font-weight:bold;}}}"]);
            n.ZP.div.withConfig({
                displayName: "category__TopRightFilterContainer",
                componentId: "sc-1fo0ahk-22"
            })(["background-color:#fff;padding:10px 2px;.list{overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch;scrollbar-width:thin;&::-webkit-scrollbar{height:5px;background:#eceff1;}&::-webkit-scrollbar-thumb{background:#aaa;}.item{line-height:20px;padding:5px 12px 10px 0px;display:inline-flex;-webkit-box-align:center;align-items:center;margin-right:0px;cursor:pointer;border-bottom:3px solid transparent;margin-bottom:0px;&.active,:hover{color:#006f3c;}}}.divider{margin-top:-3px;border:0px;border-bottom:3px solid #eceff1;}@media (max-width:991px){padding:4px;.list{overflow-x:scroll;white-space:nowrap;-webkit-overflow-scrolling:touch;&::-webkit-scrollbar{width:0;background:transparent;display:none;}}}"]), n.ZP.div.withConfig({
                displayName: "category__CategoryDescriptionContainer",
                componentId: "sc-1fo0ahk-23"
            })(["border:1px solid #eceff1;border-radius:13px;display:flex;padding:16px;.description{line-height:28px;text-align:left;ol{padding-left:12px;}}.image{border:1px solid transparent;border-radius:12px;}"]);
            var f = n.ZP.div.withConfig({
                displayName: "category__ProductCountContainer",
                componentId: "sc-1fo0ahk-24"
            })(["margin:20px 0px;@media (max-width:991px){margin:0px 0px 10px 0px;}"]);
            n.ZP.a.withConfig({
                displayName: "category__CategoryLink",
                componentId: "sc-1fo0ahk-25"
            })(["font-family:Arimo;font-size:14px;color:#333;&.active,:hover{color:#006f3c;}"]);
            var h = n.ZP.div.withConfig({
                    displayName: "category__ProductListContent",
                    componentId: "sc-1fo0ahk-26"
                })(["width:100%;max-width:991px;border:none;border-radius:0px;"]),
                x = n.ZP.div.withConfig({
                    displayName: "category__FooterSection",
                    componentId: "sc-1fo0ahk-27"
                })(["display:flex;justify-content:center;.view-more{background:#fff;color:#006f3c;font-size:14px;display:flex;margin:8px 16px 0px 16px;height:36px;justify-content:center;align-items:center;border-radius:4px;border:1px solid #006f3c;position:relative;overflow:hidden;cursor:pointer;width:360px;@media (max-width:991px){width:100%;}}"])
        },
        83971: function(e, t, o) {
            "use strict";
            o.d(t, {
                Z: function() {
                    return circular_progress_loading
                }
            }), o(67294);
            var n = o(13e3),
                i = o.n(n),
                a = o(50066).ZP.div.withConfig({
                    displayName: "loadingstyle__LoadingBox",
                    componentId: "sc-jr6bp7-0"
                })(["&.loading{width:100%;display:flex;justify-content:center;img{width:100%;}}"]),
                r = o(85893),
                circular_progress_loading = function() {
                    return (0, r.jsx)(r.Fragment, {
                        children: (0, r.jsx)(a, {
                            className: "loading",
                            children: (0, r.jsx)("img", {
                                style: {
                                    width: "40px"
                                },
                                src: i(),
                                alt: ""
                            })
                        })
                    })
                }
        },
        13e3: function(e) {
            e.exports = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBzdHlsZT0ibWFyZ2luOiBhdXRvOyBiYWNrZ3JvdW5kOiBub25lOyBkaXNwbGF5OiBibG9jazsgc2hhcGUtcmVuZGVyaW5nOiBhdXRvOyIgd2lkdGg9IjIwMHB4IiBoZWlnaHQ9IjIwMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiPgo8cGF0aCBkPSJNMTAgNTBBNDAgNDAgMCAwIDAgOTAgNTBBNDAgNDIgMCAwIDEgMTAgNTAiIGZpbGw9IiMwMDVhYWIiIHN0cm9rZT0ibm9uZSIgdHJhbnNmb3JtPSJyb3RhdGUoMTIzLjQ4NyA1MCA1MSkiPgogIDxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiBkdXI9IjFzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MSIgdmFsdWVzPSIwIDUwIDUxOzM2MCA1MCA1MSI+PC9hbmltYXRlVHJhbnNmb3JtPgo8L3BhdGg+CjwhLS0gW2xkaW9dIGdlbmVyYXRlZCBieSBodHRwczovL2xvYWRpbmcuaW8vIC0tPjwvc3ZnPg=="
        }
    }
]);