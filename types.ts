
export enum Sender {
  USER = 'user',
  AI = 'ai',
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  file?: {
    url: string;
    type: string;
  };
}

export interface UploadedFile {
    name: string;
    mimeType: string;
    data: ArrayBuffer;
    base64: string;
}
