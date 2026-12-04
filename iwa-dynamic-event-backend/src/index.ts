/* =========================================================
   STRAPI APPLICATION LIFECYCLE
   IWA GLOBAL UTILITIES SUMMIT

   SECURITY:
   Restrict GraphQL access to published content only.
========================================================= */

import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';

const { ForbiddenError } = errors;


/* =========================================================
   DOCUMENT PUBLICATION PARAMETERS
========================================================= */

type PublicationParams = {
  status?: 'draft' | 'published';
};


export default {

  /* =====================================================
     REGISTER
  ===================================================== */

  register({ strapi }: { strapi: Core.Strapi }) {

    strapi.documents.use(async (context, next) => {

      /* Get current request context */

      const requestContext =
        strapi.requestContext.get();


      /* Identify GraphQL requests */

      const requestPath =
        requestContext?.path?.replace(/\/+$/, '');

      const isGraphQLRequest =
        requestPath === '/graphql';


      /* Identify document read operations */

      const isReadOperation = [
        'findOne',
        'findFirst',
        'findMany',
        'count'
      ].includes(context.action);


      /* Check whether Draft & Publish is enabled */

      const supportsDraftAndPublish =
        context.contentType?.options?.draftAndPublish === true;


      /* ================================================
         GRAPHQL PUBLISHED CONTENT PROTECTION
      ================================================ */

      if (
        isGraphQLRequest &&
        isReadOperation &&
        supportsDraftAndPublish
      ) {

        /* FIX: Explicitly type publication parameters */

        const params =
          context.params as PublicationParams;


        /* Reject explicit draft requests */

        if (params.status === 'draft') {

          strapi.log.warn(
            `[SECURITY] Blocked GraphQL draft access: ${context.uid}`
          );

          throw new ForbiddenError(
            'Draft content access is not permitted.'
          );

        }


        /* Enforce published content only */

        params.status = 'published';

      }


      /* Continue normal Strapi processing */

      return next();

    });

  },


  /* =====================================================
     BOOTSTRAP
  ===================================================== */

  bootstrap({ strapi }: { strapi: Core.Strapi }) {

    strapi.log.info(
      '[SECURITY] GraphQL published-content protection enabled.'
    );

  },

};