import { object, string, optional, InferOutput, number, array } from "valibot";

export const ImageSchema = object({
  id: string(),
  height: number(),
  width: number(),
  alt_description: optional(string()),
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

export const ResponseImages = array(
  ImageSchema
)



export type Image = InferOutput<typeof ImageSchema>;
