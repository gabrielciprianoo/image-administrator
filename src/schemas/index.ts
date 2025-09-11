import { object, string, optional, InferOutput, number } from "valibot";

export const ImageSchema = object({
  id: string(),
  alt_description: optional(string(), ""),
  urls: object({
    small: string(),   
    regular: string(), 
  }),
  user: object({
    name: string(),
    profile_image: object({
      small: optional(string(), ""),
    }),
  }),
  likes: optional(number(), 0),
  links: object({
    download: string(),
  }),
});



export type Image = InferOutput<typeof ImageSchema>;
