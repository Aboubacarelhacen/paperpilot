
export interface DocumentMetadata {
  id: string;
  name: string;
  content: string; // HTML content from Mammoth
  createdAt: string;
}

const STORAGE_KEY = 'paperpilot_documents_v2';

export const documentsStore = {
  getDocuments: (): DocumentMetadata[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  addDocument: (doc: DocumentMetadata) => {
    const docs = documentsStore.getDocuments();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([doc, ...docs]));
  },

  updateDocument: (id: string, content: string) => {
    const docs = documentsStore.getDocuments().map(d => 
      d.id === id ? { ...d, content } : d
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  },

  removeDocument: (id: string) => {
    const docs = documentsStore.getDocuments().filter(d => d.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  }
};
