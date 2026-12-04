import { watchActionExpiry } from './action-expiry.js';
import { mountMemorial } from './memorial.js';
import { mountNavigation } from './navigation.js';

watchActionExpiry();
mountNavigation();
mountMemorial();
