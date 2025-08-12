// Database stub functions for development
window.trickleListObjects = async function(objectType, limit = 100, descent = true, nextPageToken) {
  console.warn('Database function trickleListObjects is stubbed');
  return { items: [], nextPageToken: null };
};

window.trickleCreateObject = async function(objectType, objectData) {
  console.warn('Database function trickleCreateObject is stubbed');
  return { 
    objectId: Math.random().toString(36).substr(2, 9),
    objectType,
    objectData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
};

window.trickleGetObject = async function(objectType, objectId) {
  console.warn('Database function trickleGetObject is stubbed');
  return null;
};

window.trickleUpdateObject = async function(objectType, objectId, objectData) {
  console.warn('Database function trickleUpdateObject is stubbed');
  return { 
    objectId,
    objectType,
    objectData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
};

window.trickleDeleteObject = async function(objectType, objectId) {
  console.warn('Database function trickleDeleteObject is stubbed');
  return;
};

window.invokeAIAgent = async function(systemPrompt, userPrompt) {
  console.warn('AI function invokeAIAgent is stubbed');
  return 'Función de IA no disponible en modo de desarrollo';
};