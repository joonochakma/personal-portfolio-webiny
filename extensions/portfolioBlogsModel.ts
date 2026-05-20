import { ModelFactory } from "webiny/api/cms/model";

class PortfolioBlogsModelFactory implements ModelFactory.Interface {
  async execute(builder: ModelFactory.Builder): ModelFactory.Return {
    const model = builder.public({
      modelId: "portfolioBlogs",
      name: "Portfolio Blogs",
      group: "ungrouped",
      singularApiName: "Blog",
      pluralApiName: "Blogs"
    });

    model.description("The blog model");

    model.fields((fields: ModelFactory.FieldBuilder) => ({
      blogId: fields
        .number()
        .label("Blog ID")
        .storageId("number@blogId")
        .renderer("numberInput"),
      title: fields
        .text()
        .label("Title")
        .storageId("text@title")
        .required("Title is required")
        .renderer("textInput"),
      slug: fields
        .text()
        .label("Slug")
        .storageId("text@slug")
        .renderer("textInput"),
      href: fields
        .text()
        .label("Href")
        .storageId("text@href")
        .renderer("textInput"),
      description: fields
        .longText()
        .label("Description")
        .storageId("long-text@description")
        .renderer("textarea"),
      imageUrl: fields
        .text()
        .label("Image")
        .storageId("text@imageUrl")
        .renderer("textInput"),
      publishedDate: fields
        .text()
        .label("Published Date")
        .storageId("text@publishedDate")
        .renderer("textInput"),
      datetime: fields
        .datetime()
        .label("Datetime")
        .storageId("datetime@datetime")
        .dateOnly()
        .placeholder("yyyy-mm-dd")
        .renderer("dateTimeInput"),
      category: fields
        .text()
        .label("Categories")
        .storageId("text@category")
        .list()
        .renderer("textInputs"),
      github: fields
        .text()
        .label("GitHub")
        .storageId("text@github")
        .renderer("textInput"),
      live: fields
        .text()
        .label("Live")
        .storageId("text@live")
        .renderer("textInput"),
      data: fields
        .object()
        .label("Sections")
        .storageId("object@data")
        .list()
        .fields((subFields: ModelFactory.FieldBuilder) => ({
          heading: subFields.text().label("Heading").renderer("textInput"),
          content: subFields
            .longText()
            .label("Content")
            .renderer("textarea")
        }))
        .layout([["heading"], ["content"]])
        .renderer("objectAccordionMultiple")
    }));

    model.layout([
      ["blogId"],
      ["title"],
      ["slug"],
      ["href"],
      ["description"],
      ["imageUrl"],
      ["publishedDate", "datetime"],
      ["category"],
      ["github", "live"],
      ["data"]
    ]);

    model.titleFieldId("title");
    model.descriptionFieldId("description");
    model.imageFieldId("imageUrl");

    return [model];
  }
}

export const portfolioBlogsModel = ModelFactory.createImplementation({
  implementation: PortfolioBlogsModelFactory,
  dependencies: []
});
