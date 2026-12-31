// Load the renderer at the physical diagram. A static browser or a disabled
// GPU still gets the same four selectable layers in the Canvas 2D drawing.
export async function mountWorkstation(canvas,onPick) {
  let context;
  try {
    if(window.WebGL2RenderingContext)context=canvas.getContext('webgl2',{
      alpha:true,antialias:true,powerPreference:'low-power'
    });
    if(context) {
      const {createViewer}=await import('./workstation-model.js?v=1');
      return createViewer(canvas,context,onPick);
    }
  } catch(error) {
    console.warn('Using the illustrated workstation view.',error);
    if(context){
      // A canvas that has been initialized with WebGL cannot switch to 2D.
      const replacement=canvas.cloneNode(false);
      canvas.replaceWith(replacement);canvas=replacement;
      context.getExtension('WEBGL_lose_context')?.loseContext();
    }
  }
  const fallback=await import('./workstation-fallback.js?v=1');
  return fallback.mountWorkstation(canvas,onPick);
}
