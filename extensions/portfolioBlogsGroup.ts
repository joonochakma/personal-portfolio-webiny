import { ModelGroupFactory } from "webiny/api/cms/group";

class PortfolioBlogsGroupFactory implements ModelGroupFactory.Interface {
  async execute(): ModelGroupFactory.Return {
    return [
      {
        slug: "ungrouped",
        name: "Ungrouped",
        icon: { type: "icon", name: "fas/star" }
      }
    ];
  }
}

export const portfolioBlogsGroup = ModelGroupFactory.createImplementation({
  implementation: PortfolioBlogsGroupFactory,
  dependencies: []
});
