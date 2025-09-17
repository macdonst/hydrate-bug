import { documentEventHandler } from "@sanity/functions";
const handler = documentEventHandler(
  async ({ context, event }) => {
    console.log(context, event);
  }
);
export {
  handler
};
