import React from "react";
import { Infra, Api } from "webiny/extensions";
import { Cognito } from "@webiny/cognito";

export const Extensions = () => {
  return (
    <>
      <Api.Extension src="extensions/portfolioBlogsGroup.ts" />
      <Api.Extension src="extensions/portfolioBlogsModel.ts" />

      <Infra.Api.CustomDomains
        domains={["cms.joono.work"]}
        sslMethod="sni-only"
        certificateArn="arn:aws:acm:ap-southeast-2:730335304134:certificate/62ff9f6c-3681-46bb-8528-299cce4bdf43"
      />

      <Infra.Aws.DefaultRegion name={"ap-southeast-2"} />
      {/* Encryption MUST always be configured for production environments. */}
      <Infra.Env.IsProd>
        <Infra.Encryption
          passphrase={process.env.WEBINY_ENCRYPTION_PASSPHRASE || ""}
        />
      </Infra.Env.IsProd>
      <Cognito />
    </>
  );
};
