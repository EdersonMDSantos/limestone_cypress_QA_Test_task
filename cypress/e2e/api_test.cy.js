describe("API Test", () => {
  it("should return a valid response", () => {
    cy.request("https://jsonplaceholder.typicode.com/posts/1")
      .its("status")
      .should("eq", 200);

    cy.request("https://jsonplaceholder.typicode.com/posts/1")
      .its("body")
      .should("have.property", "id", 1);
  });
});
