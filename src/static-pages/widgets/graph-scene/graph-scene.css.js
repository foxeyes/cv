// On wide screens the canvas reaches past the element into the free space above and below it.
export default /*css*/ `
graph-scene {
  position: relative;
  display: block;

  & canvas {
    position: absolute;
    top: 0;
    left: 0;
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  @media screen and (width >= 760px) {
    & canvas {
      top: -8%;
      height: 116%;
    }
  }
}
`;
