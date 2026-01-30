import {translate} from '@localization';

// export const TOPICS = (): string[] => [

//   translate('ANCHOR_OF_CALMNESS'),
//   translate('BRIDGE_OF_HEARTS'),
//   translate('FLOW_OF_TRUST'),
//   translate('SELF_ALIGNMENT'),
//   translate('WINGS_OF_VOCATION'),
//   // translate('SELF_CONFIDENCE'),
// ];

export interface PromptType {
  title: string;
  subtitle: string;
  role: string;
}

export const TOPICS = (): PromptType[] => [
  {
    title: translate('REYOUVATE_ANALYSE'),
    subtitle: '',
    role: 'reyouvate_analyse_de1',
  },
  {
    title: translate('STRAGETIC_NAVIGATOR'),
    subtitle: '',
    role: 'strategic_match',
  },
  {
    title: translate('SUPER_SELLER'),
    subtitle: '',
    role: 'super_seller',
  },
  {
    title: translate('REYOUVATE_AGENT4'),
    subtitle: '',
    role: 'wahrnehmungstypus',
  },
  {
    title: translate('REYOUVATE_AGENT5'),
    subtitle: '',
    role: 'glaubenssatz_konfigurator',
  },
];
