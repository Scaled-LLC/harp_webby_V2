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
              S.listItem().title('Site Layout').id('harpSiteLayout').child(S.document().schemaType('harpSiteLayout').documentId('harpSiteLayout')),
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
              S.listItem().title('Home Page (/)').id('harpHomePage').child(S.document().schemaType('harpHomePage').documentId('harpHomePage')),
              S.listItem()
                .title('Almost There (/almost-there)')
                .id('harpAlmostTherePage')
                .child(S.document().schemaType('harpAlmostTherePage').documentId('harpAlmostTherePage')),
              S.listItem()
                .title('Confirmation Page (/confirmation)')
                .id('harpConfirmationPage')
                .child(S.document().schemaType('harpConfirmationPage').documentId('harpConfirmationPage')),
              S.listItem()
                .title('Training Page (/training)')
                .id('harpTrainingPage')
                .child(S.document().schemaType('harpTrainingPage').documentId('harpTrainingPage')),
              S.listItem().title('Watch Page (/watch)').id('harpWatchPage').child(S.document().schemaType('harpWatchPage').documentId('harpWatchPage')),
              S.listItem().title('Apply Page (/apply)').id('harpApplyPage').child(S.document().schemaType('harpApplyPage').documentId('harpApplyPage')),
              S.listItem()
                .title('Call Confirmed (/call-confirmed)')
                .id('harpCallConfirmedPage')
                .child(S.document().schemaType('harpCallConfirmedPage').documentId('harpCallConfirmedPage')),
              S.listItem()
                .title('DM Qualifier (/dm)')
                .id('harpDmQualifierPage')
                .child(S.document().schemaType('harpDmQualifierPage').documentId('harpDmQualifierPage')),
            ]),
        ),
    ])
