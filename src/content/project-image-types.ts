export type ProjectImage = {
  name: string;
  src: string;
  type: "image";
};

export type ProjectVideo = {
  name: string;
  src: string;
  type: "video";
};

export type ProjectMedia = ProjectImage | ProjectVideo;

export type ProjectImageSet = {
  cover: ProjectImage | null;
  gallery: ProjectMedia[];
};

export type ProjectImageManifest = Record<string, ProjectImageSet>;
