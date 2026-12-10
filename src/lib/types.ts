export type Verse = {
  verse: number;
  text: string;
};

export type Translation = {
  id: string;
  name: string;
  abbreviation: string;
  license: string;
  note: string;
  verses: Verse[];
};
