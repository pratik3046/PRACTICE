import React from 'react';

function ARModel() {
  return (
    <section style={{ textAlign: 'center', padding: '40px', background: '#fafafa', borderRadius: '8px', margin: '20px 0' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '2em', color: '#333' }}>Explore Our 3D/AR Model</h2>
      
      <model-viewer
        // src: I've updated this to a sample Astronaut model.
        // You can replace this URL with a path to your own .glb or .gltf file.
        // For local files, place them in the `/public` folder and use a path like `src="/your-file.glb"`.
        src="./Astronaut.glb"
        alt="A 3D model of an astronaut"
        // auto-rotate: Automatically rotates the model.
        auto-rotate
        // camera-controls: Allows the user to rotate, pan, and zoom the model with their mouse or touch.
        camera-controls
        // ar: Enables Augmented Reality mode on supported devices.
        ar
        // ar-modes: Specifies the types of AR experiences to offer.
        ar-modes="webxr scene-viewer quick-look"
        // shadow-intensity: Controls the darkness of the shadow.
        shadow-intensity="1"
        style={{ 
          width: '100%', 
          maxWidth: '600px', 
          height: '450px', 
          borderRadius: '8px', 
          border: '1px solid #ddd',
          margin: '0 auto' 
        }}
      >
      </model-viewer>
      <p style={{ marginTop: '20px', color: '#555' }}>
        This is a new model! You can find more free 3D models on websites like Sketchfab or Poly Haven.
      </p>
    </section>
  );
}

export default ARModel;