import About from "@/views/AboutView.vue";
import { shallowMount } from "@vue/test-utils"; //prevents child components from being mounted

describe("AboutView.vue", () => {
  it("renders inner text", () => {
    const wrapper = shallowMount(About);
    expect(wrapper.text().toLowerCase()).toContain("about");
  });
});
