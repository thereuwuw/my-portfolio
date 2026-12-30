export interface Interest {
  title: string;
  image: string;
  /** Grid placement in the collage. */
  span: string;
}

export const interests: Interest[] = [
  {
    title: "Reading",
    image: "/images/interests/reading.svg",
    span: "row-span-2",
  },
  {
    title: "Music",
    image: "/images/interests/music.svg",
    span: "col-span-2",
  },
  {
    title: "Exploring technology",
    image: "/images/interests/technology.svg",
    span: "",
  },
  {
    title: "Creative experiments",
    image: "/images/interests/experiments.svg",
    span: "",
  },
  {
    title: "Learning new things",
    image: "/images/interests/learning.svg",
    span: "col-span-2",
  },
];
