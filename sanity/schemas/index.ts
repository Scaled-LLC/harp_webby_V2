import { harpHomePage } from './harpHomePage'
import { harpConfirmationPage } from './harpConfirmationPage'
import { harpTrainingPage } from './harpTrainingPage'
import { harpWatchPage } from './harpWatchPage'
import { harpApplyPage } from './harpApplyPage'
import { harpCallConfirmedPage } from './harpCallConfirmedPage'
import { samZiaLandingPage } from './samZiaLandingPage'
import { samZiaVslApplyPage } from './samZiaVslApplyPage'
import { samZiaCallConfirmedPage } from './samZiaCallConfirmedPage'
import { harpSettings } from './harpSettings'
import { samZiaSettings } from './samZiaSettings'
import { videoLibrary } from './videoLibrary'

export const schemaTypes = [
  // Harp funnel pages
  harpHomePage,
  harpConfirmationPage,
  harpTrainingPage,
  harpWatchPage,
  harpApplyPage,
  harpCallConfirmedPage,

  // Sam Zia funnel pages
  samZiaLandingPage,
  samZiaVslApplyPage,
  samZiaCallConfirmedPage,

  // Global singletons
  harpSettings,
  samZiaSettings,
  videoLibrary,
]
