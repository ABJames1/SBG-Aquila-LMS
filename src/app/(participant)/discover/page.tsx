import Catalog from "@/features/tracks/catalog";
import { tracks } from "@/data/mock/tracks";
export const metadata = { title: "Tracks | Aquila" };
export default function Discover() {
  return (
    <Catalog
      available={tracks.map(({ id, name, modules }) => ({
        id,
        name,
        count: modules.length,
      }))}
    />
  );
}
