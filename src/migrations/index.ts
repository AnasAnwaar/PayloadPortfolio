import * as migration_20260720_120235_initial from './20260720_120235_initial';
import * as migration_20260720_123148_portfolio_ui from './20260720_123148_portfolio_ui';
import * as migration_20260720_134127_homepage_content_fields from './20260720_134127_homepage_content_fields';

export const migrations = [
  {
    up: migration_20260720_120235_initial.up,
    down: migration_20260720_120235_initial.down,
    name: '20260720_120235_initial',
  },
  {
    up: migration_20260720_123148_portfolio_ui.up,
    down: migration_20260720_123148_portfolio_ui.down,
    name: '20260720_123148_portfolio_ui',
  },
  {
    up: migration_20260720_134127_homepage_content_fields.up,
    down: migration_20260720_134127_homepage_content_fields.down,
    name: '20260720_134127_homepage_content_fields'
  },
];
