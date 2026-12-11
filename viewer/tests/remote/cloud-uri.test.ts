import { expect, test } from "vitest";
import { Group } from "zarrita";
import { createSourceData } from "../../src/io";
import { openZarrRoot } from "../../src/services/http";

const AWS_IMAGE = "s3://janelia-cosem-datasets/jrc_hela-2/jrc_hela-2.zarr/recon-1/em/fibsem-uint8";

const COMPATIBLE_IMAGE = "https://livingobjects.ebi.ac.uk/idr/zarr/v0.5/idr0062A/6001240_labels.zarr";
const PREFIXED_COMPATIBLE_IMAGE = `s3+${COMPATIBLE_IMAGE}`;

test("an s3:// URI opens against Amazon's endpoint", async () => {
  expect(await openZarrRoot(AWS_IMAGE)).toBeInstanceOf(Group);
});

test("an s3+https:// URI opens against the endpoint it names", async () => {
  expect(await openZarrRoot(COMPATIBLE_IMAGE)).toBeInstanceOf(Group);
});

test("an image loads from a cloud URI as it would from an https url", async () => {
  const [fromUri] = await createSourceData({ source: PREFIXED_COMPATIBLE_IMAGE });
  const [fromUrl] = await createSourceData({
    source: COMPATIBLE_IMAGE,
  });
  expect(fromUri.axis_labels).toEqual(fromUrl.axis_labels);
  expect(fromUri.loader.length).toBe(fromUrl.loader.length);
});
