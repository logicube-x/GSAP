// gsap.to("#box",{
//     x:1000,
//     rotate:360,
//     backgroundColor:"blue",
//     duration:1.7,
//     delay:0.3
// })
// gsap.from("#box",{
//     x:1000,
//     rotate:360,
//     backgroundColor:"blue",
//     duration:1.7,
//     delay:0
// })
var tl=gsap.timeline()
tl.to("#box1",{
    x:1200,
    rotate:360,
    scale:0.5,
    duration:0.8,
    backgroundColor:"red"


})
tl.to("#box2", {
  x: 1200,
  rotate: 360,
  scale: 0.5,
  duration: 0.8,
  backgroundColor: "yellow"

});
tl.to("#box3", {
  x: 1200,
  rotate: 360,
  scale: 0.5,
  duration: 0.8,
  backgroundColor: "blue"

});