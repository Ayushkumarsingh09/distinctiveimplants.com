const CDN = "https://images.squarespace-cdn.com/content/v1/61faacdaeb65d714c98c64a3";

export const images = {
  logo: `${CDN}/97846778-7e36-40a5-b664-47bd44d590f2/thumbnail_distinctive.dental.2-07.png`,
  hero: `${CDN}/dfdce0f5-79dd-4306-b46a-413e1e3070ec/DistinctiveDentistry-453-2.jpg`,
  drApril: `${CDN}/7b379f0b-21d2-40bb-849c-78d56437e0ae/IMG_1490+copy.jpg`,
  drAprilAlt: `${CDN}/2db32fe4-bf1b-4715-a668-c426fcbf087b/thumbnail_IMG_2991.jpg`,
  office1: `${CDN}/4030acf0-d0f1-4762-beec-7621dd879bb3/DistinctiveDentistry-474.jpg`,
  office2: `${CDN}/d5430d60-59e6-4567-8ba2-72d84da89a0e/DistinctiveDentistry-471.jpg`,
  office3: `${CDN}/7d4a8e92-3def-4c5a-8935-df519fe66589/thumbnail_IMG_2989.jpg`,
  implant: `${CDN}/13f61d96-e3cc-458b-b3a7-daa5f7b09a6e/IMG_2355.jpg`,
  sedation: `${CDN}/d0d3b0a2-b511-4406-ae06-6cda5d559d04/tempImageJl1SHE.jpg`,
  aesthetics: `${CDN}/013269c9-3a13-4287-9446-ea58631ac9be/tempImageokHFzk.jpg`,
  team: {
    marcus: `${CDN}/c1eced86-f4cf-4d8d-a2d2-b7069cd0b40b/DSC_5416.jpg`,
    campbell: `${CDN}/688e2046-db40-48e4-a239-2ba30043389c/1234.jpg`,
    amanda: `${CDN}/2547bec4-c17c-4a03-915f-d740a61eb87b/41601941-2897-47a8-a115-4d292d5cb20b.jpg`,
    christy: `${CDN}/9606e399-92b2-4844-b7ef-de17326c3b1a/DD84-1.jpg`,
    yolanda: `${CDN}/803a7753-62ae-4733-89ff-60dc757be1ae/dd364jpg.jpg`,
    alexa: `${CDN}/fccc63c8-a198-4c46-a237-b4ebc9c01f50/123.jpg`,
  },
  transformation: {
    before1: `${CDN}/96d25468-e0dd-4466-b5b3-c902297398d4/tempImage9UQULD.jpg`,
    after1: `${CDN}/5ee751ca-701e-4f0a-80de-4bd00a3a5845/tempImage9UQULD.jpg`,
    before2: `${CDN}/d7700ab6-11df-4eca-a707-a95fa87a42f5/thumbnail_IMG_2991.jpg`,
    after2: `${CDN}/7774123f-35ec-4f1b-b81b-752e0bafbb0d/DSC_6012+%281%29.jpg`,
  },
} as const;

export function imageUrl(path: string, width = 1500) {
  return `${path}?format=${width}w`;
}
