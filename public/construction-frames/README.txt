Drop your 200 frames into this folder, named:

  frame_001.jpg
  frame_002.jpg
  ...
  frame_200.jpg

The canvas in src/components/ConstructionCanvas.jsx will pick them up
automatically via the preloader hook in src/hooks/useImageSequence.js.

If your assets are .png or .webp, update the `ext` prop in src/App.jsx:

  ext: "webp"

If you change FRAME_COUNT, also update the preloader copy in
src/components/Preloader.jsx (the "200 frames" label).

Background blending: open src/index.css and set --bg to the EXACT
hex of your frame background so the canvas edges disappear.
