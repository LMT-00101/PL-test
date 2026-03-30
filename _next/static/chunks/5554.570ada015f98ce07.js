"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5554], {
        78758: function(e, t, r) {
            r.d(t, {
                T: function() {
                    return ArrowNext
                }
            });
            var o = r(59499);
            r(67294);
            var n = r(85893);

            function ownKeys(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(r), !0).forEach(function(t) {
                        (0, o.Z)(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ownKeys(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }
            var ArrowNext = function(e) {
                return (0, n.jsx)("svg", _objectSpread(_objectSpread({
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 512 512",
                    width: "20"
                }, e), {}, {
                    children: (0, n.jsx)("path", {
                        d: "M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z",
                        fill: "currentColor",
                        stroke: "currentColor"
                    })
                }))
            }
        },
        73181: function(e, t, r) {
            r.d(t, {
                z: function() {
                    return ArrowPrev
                }
            }), r(67294);
            var o = r(85893),
                ArrowPrev = function() {
                    return (0, o.jsx)("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        viewBox: "0 0 512 512",
                        width: "20",
                        children: (0, o.jsx)("path", {
                            d: "M217.9 256L345 129c9.4-9.4 9.4-24.6 0-33.9-9.4-9.4-24.6-9.3-34 0L167 239c-9.1 9.1-9.3 23.7-.7 33.1L310.9 417c4.7 4.7 10.9 7 17 7s12.3-2.3 17-7c9.4-9.4 9.4-24.6 0-33.9L217.9 256z",
                            fill: "currentColor",
                            stroke: "currentColor"
                        })
                    })
                }
        },
        15554: function(e, t, r) {
            r.r(t), r.d(t, {
                default: function() {
                    return CustomCarousel
                }
            });
            var o = r(59499),
                n = r(4730);
            r(67294);
            var i = r(86529),
                s = r(50066),
                c = r(50056),
                a = r(78758),
                l = r(73181),
                u = r(41673),
                p = r(85893),
                d = ["data", "deviceType", "component", "autoPlay", "showDots", "infinite", "customLeftArrow", "customRightArrow", "itemClass", "isRtl"];

            function ownKeys(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var o = Object.getOwnPropertySymbols(e);
                    t && (o = o.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, o)
                }
                return r
            }

            function _objectSpread(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ownKeys(Object(r), !0).forEach(function(t) {
                        (0, o.Z)(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ownKeys(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    })
                }
                return e
            }
            var b = (0, s.ZP)("button").withConfig({
                    displayName: "carousel__ButtonPrev",
                    componentId: "sc-x0pv5a-0"
                })(["height:40px;width:24px;display:flex;align-items:center;justify-content:center;background-color:transparent;color:hsla(0,0%,100%,0%);;box-shadow:none;padding:0;border-radius:0px;border:0;outline:0;cursor:pointer;position:absolute;top:46%;left:0px;margin-top:-20px;z-index:99;&:hover{background-color:rgba(0,0,0,0.2);color:hsla(0,0%,100%,.4);box-shadow:", ";}"], (0, c.R)("shadows.base", "0 3px 6px rgba(0, 0, 0, 0.16)")),
                f = (0, s.ZP)("button").withConfig({
                    displayName: "carousel__ButtonNext",
                    componentId: "sc-x0pv5a-1"
                })(["height:40px;width:24px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0px;background-color:transparent;color:hsla(0,0%,100%,0%);;box-shadow:none;border:0;outline:0;cursor:pointer;position:absolute;top:46%;right:0px;margin-top:-20px;z-index:99;&:hover{background-color:rgba(0,0,0,0.2);color:hsla(0,0%,100%,.4);box-shadow:", ";}"], (0, c.R)("shadows.base", "0 3px 6px rgba(0, 0, 0, 0.16)")),
                h = (0, s.ZP)("div").withConfig({
                    displayName: "carousel__ButtonGroupWrapper",
                    componentId: "sc-x0pv5a-2"
                })([""]),
                PrevButton = function(e) {
                    var t = e.onClick,
                        r = e.children;
                    return (0, p.jsx)(b, {
                        onClick: function(e) {
                            e.preventDefault(), t()
                        },
                        className: "prevButton",
                        children: r
                    })
                },
                NextButton = function(e) {
                    var t = e.onClick,
                        r = e.children;
                    return (0, p.jsx)(f, {
                        onClick: function(e) {
                            e.preventDefault(), t()
                        },
                        className: "nextButton",
                        children: r
                    })
                },
                ButtonGroup = function(e) {
                    var t = e.next,
                        r = e.previous,
                        o = (0, u.b)().isRtl;
                    return (0, p.jsx)(h, {
                        children: o ? (0, p.jsxs)(p.Fragment, {
                            children: [(0, p.jsx)(NextButton, {
                                onClick: function() {
                                    return t()
                                },
                                className: "rtl",
                                children: (0, p.jsx)(l.z, {})
                            }), (0, p.jsx)(PrevButton, {
                                onClick: function() {
                                    return r()
                                },
                                children: (0, p.jsx)(a.T, {})
                            })]
                        }) : (0, p.jsxs)(p.Fragment, {
                            children: [(0, p.jsx)(PrevButton, {
                                onClick: function() {
                                    return r()
                                },
                                children: (0, p.jsx)(l.z, {})
                            }), (0, p.jsx)(NextButton, {
                                onClick: function() {
                                    return t()
                                },
                                children: (0, p.jsx)(a.T, {})
                            })]
                        })
                    })
                },
                x = {
                    desktop: {
                        breakpoint: {
                            max: 3e3,
                            min: 1024
                        },
                        items: 1
                    },
                    tablet: {
                        breakpoint: {
                            max: 1024,
                            min: 464
                        },
                        items: 1
                    },
                    mobile: {
                        breakpoint: {
                            max: 464,
                            min: 0
                        },
                        items: 1
                    }
                };

            function CustomCarousel(e) {
                var t = e.data,
                    r = e.deviceType,
                    o = (r.mobile, r.tablet, r.desktop, e.component),
                    s = e.autoPlay,
                    c = e.showDots,
                    a = e.infinite,
                    l = (e.customLeftArrow, e.customRightArrow, e.itemClass),
                    u = (e.isRtl, (0, n.Z)(e, d));
                return (0, p.jsx)("div", {
                    dir: "ltr",
                    children: (0, p.jsx)(i.default, _objectSpread(_objectSpread({
                        arrows: !1,
                        responsive: x,
                        showDots: void 0 !== c && c,
                        slidesToSlide: 1,
                        infinite: void 0 === a || a,
                        containerClass: "container-with-dots",
                        itemClass: l,
                        autoPlay: void 0 !== s && s,
                        autoPlaySpeed: 3e3,
                        renderButtonGroupOutside: !0,
                        additionalTransfrom: 0,
                        customButtonGroup: (0, p.jsx)(ButtonGroup, {})
                    }, u), {}, {
                        children: t.map(function(e, t) {
                            if (o) return o(e);
                            var r = e.link,
                                n = null == e ? void 0 : e.screenType,
                                i = "";
                            switch (n) {
                                case "Content":
                                    i = "posts";
                                    break;
                                case "Item":
                                    i = "products";
                                    break;
                                case "Collection":
                                    i = "collection"
                            }
                            return (0, p.jsx)("div", {
                                style: {
                                    padding: "0px",
                                    overflow: "hidden"
                                },
                                children: (0, p.jsx)("a", {
                                    href: "".concat(i, "/").concat(r),
                                    style: {
                                        display: "flex",
                                        cursor: "pointer"
                                    },
                                    target: e.subTitle ? "_blank" : "_self",
                                    rel: "noreferrer",
                                    children: (0, p.jsx)("img", {
                                        src: e.imgSrc,
                                        alt: e.alt,
                                        style: {
                                            width: "100%",
                                            height: "100%",
                                            display: "block",
                                            position: "relative"
                                        }
                                    }, e.id)
                                })
                            }, t)
                        })
                    }))
                })
            }
        }
    }
]);