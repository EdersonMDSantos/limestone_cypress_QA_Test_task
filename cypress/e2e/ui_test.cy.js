describe("UI Test", () => {
  it("should load homepage and check visible element", () => {
    cy.visit("/");
    cy.contains("Kitchen Sink").should("be.visible");
  });

  it("should navigate to 'Commands' page", () => {
    cy.contains("Commands").click();
    cy.url().should("include", "/commands");
  });
});
