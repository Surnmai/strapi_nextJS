import qs from "qs";
import { fetchAPI } from "@/utils/fetch-api";
import { getStrapiURL } from "@/utils/get-strapi-url";

const BASE_URL = getStrapiURL();

// Home page
const homePageQuery = qs.stringify({
  populate: {
    blocks: {
      on: {
        "blocks.hero-section": {
          populate: {
            image: {
              fields: ["url", "alternativeText"],
            },
            logo: {
              populate: {
                image: {
                  fields: ["url", "alternativeText"],
                },
              },
            },
            cta: true,
          },
        },
        "blocks.info-block": {
          populate: {
            image: {
              fields: ["url", "alternativeText"],
            },
            cta: true,
          },
        },
      },
    },
  },
});

export const getHomePage = async () => {
  // "use cache";

  const path = "/api/home";

  const url = new URL(path, BASE_URL);
  url.search = homePageQuery;
  return await fetchAPI(url.href, { method: "GET" });
};

// Experience Page
const pageBySlugQuery = (slug: string) =>
  qs.stringify(
    {
      filters: {
        slug: {
          $eq: slug,
        },
      },
      populate: {
        blocks: {
          on: {
            "blocks.hero-section": {
              populate: {
                image: {
                  fields: ["url", "alternativeText"],
                },
                logo: {
                  populate: {
                    image: {
                      fields: ["url", "alternativeText"],
                    },
                  },
                },
                cta: true,
              },
            },
            "blocks.info-block": {
              populate: {
                image: {
                  fields: ["url", "alternativeText"],
                },
                cta: true,
              },
            },
            "blocks.featured-article": {
              populate: {
                image: {
                  fields: ["url", "alternativeText"],
                },
                link: true,
              },
            },
            "blocks.subscribe": {
              populate: "*",
            },
          },
        },
      },
    },
    { encodeValuesOnly: true },
  );

export async function getPageBySlug(slug: string) {
  const path = "/api/home-pages";
  const url = new URL(path, BASE_URL);
  url.search = pageBySlugQuery(slug);
  return await fetchAPI(url.href, { method: "GET" });
}

// Nav bar & footer
const globalSettingQuery = qs.stringify({
  populate: {
    header: {
      populate: {
        logo: {
          populate: {
            image: {
              fields: ["url", "alternativeText"],
            },
          },
        },
        navigation: true,
        cta: true,
      },
    },
    footer: {
      populate: {
        logo: {
          populate: {
            image: {
              fields: ["url", "alternativeText"],
            },
          },
        },
        navigation: true,
        policies: true,
      },
    },
  },
});

export async function getGlobalSettings() {
  const path = "/api/global";
  const url = new URL(path, BASE_URL);
  url.search = globalSettingQuery;
  return fetchAPI(url.href, { method: "GET" });
}
