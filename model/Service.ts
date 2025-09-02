// Define a type for your raw JSON data
export interface ServiceJson {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export class Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;

  constructor(
    id: string,
    title: string,
    description: string,
    imageUrl: string
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.imageUrl = imageUrl;
  }

  // Now json must match ServiceJson
  static fromJson(json: ServiceJson): Service {
    return new Service(json.id, json.title, json.description, json.imageUrl);
  }

  toJson(): ServiceJson {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      imageUrl: this.imageUrl,
    };
  }
}
