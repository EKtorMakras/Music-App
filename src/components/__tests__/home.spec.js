import { shallowMount } from "@vue/test-utils";
import Home from "@/views/HomeView.vue";
import SongItem from "@/components/SongItem.vue";

describe("Home.vue", () => {
  it("renders list of songs", () => {
    const songs = [{}, {}, {}];

    const component = shallowMount(Home, {
      data() {
        return {
          songs,
        };
      },
      global: {
        mocks: {
          $t: (msg) => msg,
        },
      },
    });

    const items = component.findAllComponents(SongItem);

    items.forEach((item, index) => {
      expect(item.props().song).toEqual(songs[index]);
    });

    expect(items.length).toBe(songs.length);
  });
});
