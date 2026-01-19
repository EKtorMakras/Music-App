import { shallowMount, RouterLinkStub } from "@vue/test-utils";
import SongItem from "@/components/SongItem.vue";
import { describe } from "vitest";

describe("Router", () => {
  it("renders router link correctly", () => {
    const song = {
      docId: "abc",
    };

    const wrapper = shallowMount(SongItem, {
      props: { song },
      global: {
        components: {
          "router-link": RouterLinkStub,
        },
      },
    });

    const link = wrapper.findComponent(RouterLinkStub);

    expect(link.props().to).toEqual({
      name: "song",
      params: { id: song.docId },
    });
  });
});
