import { StructureBuilder } from 'sanity/structure'

export const deskStructure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Global Settings')
        .child(
          S.list()
            .title('Global Settings')
            .items([
              S.listItem().title('Harp Settings').id('harpSettings').child(S.document().schemaType('harpSettings').documentId('harpSettings')),
              S.listItem().title('Sam Zia Settings').id('samZiaSettings').child(S.document().schemaType('samZiaSettings').documentId('samZiaSettings')),
              S.listItem().title('Video Library').id('videoLibrary').child(S.document().schemaType('videoLibrary').documentId('videoLibrary')),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Harp Funnel')
        .child(
          S.list()
            .title('Harp Funnel Pages')
            .items([
              S.listItem().title('Home Page').id('harpHomePage').child(S.document().schemaType('harpHomePage').documentId('harpHomePage')),
              S.listItem().title('Training Page').id('harpTrainingPage').child(S.document().schemaType('harpTrainingPage').documentId('harpTrainingPage')),
              S.listItem().title('Watch Page').id('harpWatchPage').child(S.document().schemaType('harpWatchPage').documentId('harpWatchPage')),
              S.listItem().title('Apply Page').id('harpApplyPage').child(S.document().schemaType('harpApplyPage').documentId('harpApplyPage')),
              S.listItem()
                .title('Call Confirmed')
                .id('harpCallConfirmedPage')
                .child(S.document().schemaType('harpCallConfirmedPage').documentId('harpCallConfirmedPage')),
              S.listItem()
                .title('Confirmation Page')
                .id('harpConfirmationPage')
                .child(S.document().schemaType('harpConfirmationPage').documentId('harpConfirmationPage')),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Sam Zia Funnel')
        .child(
          S.list()
            .title('Sam Zia Funnel Pages')
            .items([
              S.listItem().title('Landing Page').id('samZiaLandingPage').child(S.document().schemaType('samZiaLandingPage').documentId('samZiaLandingPage')),
              S.listItem()
                .title('VSL / Apply Page')
                .id('samZiaVslApplyPage')
                .child(S.document().schemaType('samZiaVslApplyPage').documentId('samZiaVslApplyPage')),
              S.listItem()
                .title('Call Confirmed')
                .id('samZiaCallConfirmedPage')
                .child(S.document().schemaType('samZiaCallConfirmedPage').documentId('samZiaCallConfirmedPage')),
            ]),
        ),
    ])
