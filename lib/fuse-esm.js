// lib/fuse-esm.js

// This executes the minified script in the module's scope
import './fuse.basic.min.js';

// The minified script attaches Fuse to 'self' (the global scope)
// We capture it and export it as the default for ESM
export default self.Fuse;