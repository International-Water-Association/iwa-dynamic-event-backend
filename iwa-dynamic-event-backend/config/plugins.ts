export default ({ env }) => ({

  /* =====================================================
     AWS S3 UPLOAD CONFIGURATION
  ===================================================== */

  upload: {
    config: {
      provider: '@strapi/provider-upload-aws-s3',

      providerOptions: {
        s3Options: {
          credentials: {
            accessKeyId: env('AWS_ACCESS_KEY_ID'),
            secretAccessKey: env('AWS_SECRET_ACCESS_KEY'),
          },

          region: env('AWS_REGION'),
        },

        params: {
          Bucket: env('AWS_BUCKET'),
          ACL: undefined,
        },

        baseUrl: env('AWS_BUCKET_BASE_URL'),
      },
    },
  },


  /* =====================================================
     GRAPHQL SECURITY CONFIGURATION
  ===================================================== */

  graphql: {
    enabled: true,

    config: {

      endpoint: '/graphql',

      // Retain existing generated GraphQL queries
      shadowCRUD: true,

      // Disable GraphQL Sandbox
      landingPage: false,

      // Restrict deeply nested queries
      depthLimit: 10,

      // Retain existing pagination configuration
      defaultLimit: 100,
      maxLimit: 250,

      apolloServer: {

        // SECURITY FIX: Disable schema introspection
        introspection: false,

        // SECURITY FIX: Enable CSRF prevention
        csrfPrevention: true,

        // SECURITY FIX: Hide internal stack traces
        includeStacktraceInErrorResponses: false,

      },

    },
  },


  /* =====================================================
     CKEDITOR CONFIGURATION
  ===================================================== */

  ckeditor5: {
    enabled: true,

    config: {
      editor: {

        plugins: ['HtmlEmbed'],

        toolbar: [
          'htmlEmbed',
          '|',
          'bold',
          'italic',
          'link',
          'bulletedList',
          'numberedList',
          'blockQuote',
        ],

        htmlEmbed: {
          showPreviews: true,
        },

        htmlSupport: {
          allow: [
            {
              name: /.*/,
              attributes: true,
              classes: true,
              styles: true,
            },
          ],
        },

      },
    },
  },

});