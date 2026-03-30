"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2411], {
        2411: function(e, t, n) {
            n.r(t), n.d(t, {
                default: function() {
                    return NewsMobileCarousel
                }
            });
            var i = n(16835),
                o = n(4730),
                r = n(67294),
                a = n(50066),
                s = n(50056),
                l = n(11163),
                c = n(75062),
                d = n(34067),
                u = n(85893),
                p = ["deviceType"],
                f = (0, a.ZP)("div").withConfig({
                    displayName: "news__RootContainer",
                    componentId: "sc-14hzahb-0"
                })([""]),
                h = a.ZP.div.withConfig({
                    displayName: "news__HeaderSection",
                    componentId: "sc-14hzahb-1"
                })(["display:flex;justify-content:space-between;align-items:center;padding:12px 16px;color:", ";.title{font-size:16px;line-height:24px;font-weight:500;font-family:", ";}.view-more{display:flex;justify-content:flex-start;align-items:center;a{cursor:pointer;}}"], (0, s.R)("colors.primary.regular"), (0, s.R)("fonts.heading")),
                x = a.ZP.div.withConfig({
                    displayName: "news__WrapperSection",
                    componentId: "sc-14hzahb-2"
                })(["padding:10px;position:relative;"]),
                g = a.ZP.div.withConfig({
                    displayName: "news__SliderSection",
                    componentId: "sc-14hzahb-3"
                })(["width:100%;display:-webkit-box;display:-ms-flexbox;display:flex;overflow-y:hidden;overflow-x:scroll;-webkit-overflow-scrolling:touch;&::-webkit-scrollbar{width:0;background:transparent;display:none;}.news-card{width:45%;height:fit-content;flex-shrink:0;padding:0px;.card-item{border:1px solid #d4e9e2;border-radius:12px;overflow:hidden;margin-right:10px;.image-box{position:relative;overflow:hidden;flex:1 0 auto;max-width:100%;display:flex;z-index:1;background:#fff;margin:auto;padding-bottom:50%;background-size:cover;border-radius:12px;height:120px;border:1px solid transparent;}.title{font-family:", ";color:", ";text-transform:uppercase;font-size:14px;font-weight:bold;line-height:20px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin:15px 12px 12px 12px;height:36px;cursor:pointer;}.description{font-size:14px;margin:0 16px 12px;line-height:20px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;height:60px;}}}"], (0, s.R)("fonts.heading"), (0, s.R)("colors.primary.regular"));

            function NewsMobileCarousel(e) {
                var t = e.deviceType;
                t.mobile, t.tablet, t.desktop, (0, o.Z)(e, p);
                var n = (0, l.useRouter)();
                (0, d.e_)("location");
                var a = (0, r.useState)(!1);
                a[0], a[1];
                var s = (0, c.Z)({
                        pageNumber: 1,
                        pageSize: 6
                    }),
                    m = (0, i.Z)(s, 1)[0],
                    w = (null == m ? void 0 : m.data) || [];
                if (!w) return null;
                var handleDetailNews = function(e) {
                    n.push("/khuyen-mai/".concat(e))
                };
                return (0, u.jsxs)(f, {
                    children: [(0, u.jsxs)(h, {
                        children: [(0, u.jsx)("div", {
                            className: "title",
                            children: "Tin tức"
                        }), (0, u.jsxs)("div", {
                            className: "view-more",
                            onClick: function() {
                                n.push("/khuyen-mai")
                            },
                            children: [(0, u.jsx)("a", {
                                children: (0, u.jsx)("span", {
                                    children: "Xem th\xeam"
                                })
                            }), (0, u.jsx)("i", {
                                className: "icon vns-Forward"
                            })]
                        })]
                    }), (0, u.jsx)(x, {
                        children: (0, u.jsx)(g, {
                            children: null == w ? void 0 : w.map(function(e, t) {
                                var n = (null == e ? void 0 : e.imageAvatar) || null;
                                return (0, u.jsx)("div", {
                                    className: "news-card",
                                    children: (0, u.jsxs)("div", {
                                        className: "card-item",
                                        children: [(0, u.jsx)("div", {
                                            className: "image-box",
                                            style: {
                                                backgroundImage: "url(".concat(n, ")"),
                                                backgroundPosition: "center center"
                                            }
                                        }), (0, u.jsx)("div", {
                                            className: "title",
                                            onClick: function() {
                                                handleDetailNews(null == e ? void 0 : e.seoName)
                                            },
                                            children: null == e ? void 0 : e.title
                                        }), (0, u.jsx)("div", {
                                            className: "description",
                                            children: (0, u.jsx)("div", {
                                                dangerouslySetInnerHTML: {
                                                    __html: null == e ? void 0 : e.sapo
                                                }
                                            })
                                        })]
                                    })
                                }, t)
                            })
                        })
                    })]
                })
            }
        },
        75062: function(e, t, n) {
            var i = n(67294),
                o = n(91709);
            t.Z = function(e) {
                var t = (0, i.useState)(null),
                    n = t[0],
                    r = t[1],
                    a = (0, i.useState)(null),
                    s = a[0],
                    l = a[1],
                    c = (0, i.useState)(!1),
                    d = c[0],
                    u = c[1];
                return (0, i.useEffect)(function() {
                    u(!0), (0, o.dD)(e).then(function(e) {
                        u(!1), r(e)
                    }).catch(function(e) {
                        l(e), u(!1)
                    })
                }, []), [n, d, s]
            }
        },
        91709: function(e, t, n) {
            n.d(t, {
                AV: function() {
                    return getDetailNews
                },
                dD: function() {
                    return getNews
                },
                s6: function() {
                    return getNewsVideoImage
                }
            });
            var i = n(53432),
                o = n(17563),
                r = n(14285),
                a = n(56142);

            function getNews(e) {
                var t = o.stringify((0, r.SJ)(e));
                return new Promise(function(e, n) {
                    i.Z.get("".concat(a.hw.HOMEPAGE, "&").concat(t)).then(function(t) {
                        200 === t.status && e(t.data), n(t.data)
                    }).catch(function(e) {
                        n(e)
                    })
                })
            }

            function getNewsVideoImage(e) {
                return new Promise(function(t, n) {
                    i.Z.get("mt/api/plg/v1/news/".concat(e, "/related")).then(function(e) {
                        200 === e.status && t(e.data), n(e.data)
                    }).catch(function(e) {
                        n(e)
                    })
                })
            }

            function getDetailNews(e) {
                return new Promise(function(t, n) {
                    i.Z.get(a.CV + "/" + e + "?viewingSeoName=" + e).then(function(e) {
                        200 === e.status && t(e.data), n(e.data)
                    }).catch(function(e) {
                        n(e)
                    })
                })
            }
        },
        4730: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return _objectWithoutProperties
                }
            });

            function _objectWithoutProperties(e, t) {
                if (null == e) return {};
                var n, i, o = function(e, t) {
                    if (null == e) return {};
                    var n, i, o = {},
                        r = Object.keys(e);
                    for (i = 0; i < r.length; i++) n = r[i], t.indexOf(n) >= 0 || (o[n] = e[n]);
                    return o
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    for (i = 0; i < r.length; i++) n = r[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                }
                return o
            }
        }
    }
]);