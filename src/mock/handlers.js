import { rest } from "msw";

import NetworksResponse from "./networks/index.json";
import WhitelistingResponse from "./whitelisting/index.json";
import Onip from "./whitelisting/index.json";

export const handlers = [
  rest.get("http://localhost:3030/api/networks", (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(NetworksResponse)
    );
  }),
  rest.get("http://localhost:3030/api/project/whitelist-1/whitelist", (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(WhitelistingResponse)
    );
  }),
  rest.get("https://jsonip.com/", (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json(Onip)
    );
  }),
];
