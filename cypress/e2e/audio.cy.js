describe("Audio Player", () => {
  it("loads and plays an audio file", () => {
    cy.visit("/");
    cy.get(".composition-name:first").click();
    cy.get("#play-button").click();
    // eslint-disable-next-line cypress/no-unnecessary-waiting
    cy.wait(5000); // wait for 5 seconds to allow audio to play
    cy.get("#player-play-button").click();
  });
});
