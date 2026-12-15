import { grammarTopics } from './index'
import type { GrammarLevel, GrammarTopic } from './types'

type UnitDefinition = { id: string; title: string; topicIds: readonly string[] }
type GrammarUnit = { id: string; title: string; topics: GrammarTopic[] }

// 教材レビューの単元区分。各単元内の文法事項は既存の学習順で表示する。
const definitions: Record<GrammarLevel, readonly UnitDefinition[]> = {
  A1: [
    {
      id: 'sentence',
      title: '英文の基本構造・語順・品詞・文型',
      topicIds: [
        'a1-word-order', 'a1-coordination', 'a1-noun-groups',
        'a1-objects-or-no-object', 'a1-place-time-order', 'a1-explicit-subjects',
        'a1-sentence-transfer', 'a1-introductions-and-references',
        // 実践・応用
        'a1-compose-self-and-daily-life', 'a1-error-or-unnatural', 'a1-spoken-missing-words',
        // 文型・文構造
        'a1-syntax-word-classes', 'a1-syntax-sentence-elements', 'a1-syntax-modifiers', 'a1-syntax-sv-svc', 'a1-syntax-svo', 'a1-syntax-verbs-and-objects', 'a1-syntax-svoo', 'a1-syntax-svoc', 'a1-syntax-adverb-prep-conj', 'a1-syntax-five-patterns-practice',
      ],
    },
    {
      id: 'be',
      title: 'be動詞・補語',
      topicIds: [
        'a1-be', 'a1-be-sentences', 'a1-be-or-action',
        'a1-time-weather-it', 'a1-be-information-exchange',
      ],
    },
    {
      id: 'present',
      title: '一般動詞・現在形・三人称単数',
      topicIds: [
        'a1-present', 'a1-third-person', 'a1-have-got',
        'a1-like-ing', 'a1-present-habits-and-facts', 'a1-agreement-transfer',
        // 実践・応用
        'a1-choose-like-forms', 'a1-error-verb-forms',
      ],
    },
    {
      id: 'noun',
      title: '名詞・代名詞・冠詞・所有表現',
      topicIds: [
        'a1-subject-pronouns', 'a1-nouns', 'a1-articles',
        'a1-possessives', 'a1-demonstratives', 'a1-objects',
        'a1-determiner-choices', 'a1-ordering-food',
        // 実践・応用
        'a1-error-nouns-and-articles',
      ],
    },
    {
      id: 'question',
      title: '否定文・疑問文・疑問詞',
      topicIds: [
        'a1-be-questions', 'a1-do-questions', 'a1-wh-questions',
        'a1-past-questions', 'a1-quantity-questions', 'a1-dialogue-answering',
        // 実践・応用
        'a1-error-questions-and-answers', 'a1-spoken-short-replies',
      ],
    },
    {
      id: 'time-forms',
      title: '現在進行形・過去形の基礎',
      topicIds: [
        'a1-progressive', 'a1-present-contrast', 'a1-past-be',
        'a1-past', 'a1-time-reference-review', 'a1-day-in-dialogue',
      ],
    },
    {
      id: 'modifiers',
      title: '形容詞・副詞・前置詞',
      topicIds: [
        'a1-adjectives', 'a1-place', 'a1-time',
        'a1-frequency', 'a1-intensity', 'a1-prepositions-around-us', 'a1-signs-and-where',
        // 実践・応用
        'a1-error-direct-translation',
      ],
    },
    {
      id: 'basic-expressions',
      title: '基本的な助動詞・命令文・there構文',
      topicIds: [
        'a1-can', 'a1-imperative', 'a1-there',
        'a1-would-like', 'a1-let-us', 'a1-can-requests', 'a1-short-help',
        // 実践・応用
        'a1-choose-ability-habit-now', 'a1-choose-have-there-be', 'a1-nuance-direct-or-polite',
      ],
    },
  ],
  A2: [
    {
      id: 'past',
      title: '過去形・過去進行形・時制の使い分け',
      topicIds: [
        'a2-past-progressive', 'a2-habit-past', 'a2-past-time-anchors',
        'a2-past-verb-forms', 'a2-past-be-or-did', 'a2-past-events-in-order',
        'a2-past-progressive-overlap', 'a2-past-progressive-interruption', 'a2-past-habit-questions',
        'a2-past-there-was', 'a2-past-followup-conversation', 'a2-past-spoken-endings',
        // 実践・応用
        'a2-choose-used-to-or-past',
      ],
    },
    {
      id: 'future',
      title: '未来表現・予定・予測',
      topicIds: [
        'a2-going-to', 'a2-will', 'a2-arrangements',
        'a2-future-going-to-form', 'a2-future-will-commitment', 'a2-future-timetable',
        'a2-future-meeting-questions', 'a2-future-prediction-clues', 'a2-future-time-distance',
        'a2-future-calendar-time', 'a2-future-following-plan',
        // 実践・応用
        'a2-choose-future-form-in-talk', 'a2-compose-plans-and-conditions', 'a2-spoken-gonna-wanna',
        'a2-nuance-how-sure',
      ],
    },
    {
      id: 'perfect',
      title: '現在完了形・過去分詞の基礎',
      topicIds: [
        'a2-present-perfect', 'a2-perfect-experience', 'a2-perfect-result',
        'a2-perfect-auxiliary', 'a2-perfect-participle-choices', 'a2-perfect-duration-practice',
        'a2-perfect-experience-followup', 'a2-perfect-recent-events', 'a2-perfect-finished-period',
        'a2-perfect-present-checklist', 'a2-perfect-how-long-context', 'a2-perfect-move-between-times',
        'a2-time-at-the-information-desk',
        // 実践・応用
        'a2-compose-experiences', 'a2-error-duration-and-tense', 'a2-spoken-contracted-s',
      ],
    },
    {
      id: 'comparison',
      title: '比較級・最上級・数量表現',
      topicIds: [
        'a2-quantities', 'a2-too-enough', 'a2-comparative',
        'a2-superlative', 'a2-determiners', 'a2-compare-amount-practice',
        'a2-compare-quantity-sufficiency', 'a2-compare-form-practice', 'a2-compare-same-level',
        'a2-superlative-range', 'a2-compare-group-scope', 'a2-superlative-form-and-choice',
        // 実践・応用
        'a2-choose-few-or-a-few', 'a2-error-comparisons',
      ],
    },
    {
      id: 'modals',
      title: '助動詞・義務・許可・依頼・提案',
      topicIds: [
        'a2-obligation', 'a2-advice', 'a2-requests',
        'a2-ability', 'a2-modal-ability-practice', 'a2-modal-permission',
        'a2-modal-may-might-possibility', 'a2-modal-obligation-practice', 'a2-modal-prohibition-or-choice',
        'a2-modal-advice-practice', 'a2-modal-suggestions', 'a2-modal-offers',
        'a2-modal-permission-alternatives', 'a2-modal-ask-and-reply', 'a2-modal-notes-and-rules', 'a2-requests-in-conversation',
        // 実践・応用
        'a2-choose-must-or-have-to', 'a2-compose-shopping-and-requests', 'a2-error-negative-questions',
        'a2-spoken-shortened-questions', 'a2-nuance-requests-and-refusals',
      ],
    },
    {
      id: 'verb-patterns',
      title: '不定詞・動名詞・基本的な動詞の語法',
      topicIds: [
        'a2-infinitive', 'a2-gerund', 'a2-infinitive-purpose',
        'a2-basic-phrasal', 'a2-double-objects', 'a2-verb-infinitive-choices',
        'a2-verb-gerund-choices', 'a2-verb-ing-after-preposition', 'a2-verb-purpose-or-use',
        'a2-verb-infinitive-after-noun', 'a2-verb-recipient-benefit', 'a2-verb-say-and-tell',
        'a2-verb-look-and-listen', 'a2-verb-be-ready',
        // 実践・応用
        'a2-error-verb-patterns',
        // 文型・文構造
        'a2-syntax-pattern-meanings', 'a2-syntax-o-or-c', 'a2-syntax-adjective-or-adverb-complement', 'a2-syntax-svoo-rewrite', 'a2-syntax-transitive-verbs', 'a2-syntax-build-by-pattern', 'a2-syntax-verbs-both-ways',
      ],
    },
    {
      id: 'noun-adverb',
      title: '名詞・冠詞・前置詞・副詞の応用',
      topicIds: [
        'a2-countability', 'a2-articles-general', 'a2-some-any',
        'a2-adverbs', 'a2-indefinite', 'a2-one-ones',
        'a2-reflexives', 'a2-noun-articles-context', 'a2-noun-units-and-pairs',
        'a2-noun-other-choices', 'a2-noun-adjective-and-adverb', 'a2-noun-place-path',
        'a2-noun-duration-and-deadline', 'a2-noun-possessive-context', 'a2-noun-noun-compounds',
        'a2-managing-shared-supplies',
        // 実践・応用
        'a2-error-uncountable-nouns', 'a2-error-check-mixed',
        // 文型・文構造
        'a2-syntax-word-class-by-role',
      ],
    },
    {
      id: 'clauses',
      title: '基本的な受動態・関係詞・条件文・接続詞',
      topicIds: [
        'a2-clauses', 'a2-zero-conditional', 'a2-first-conditional',
        'a2-passive', 'a2-relative', 'a2-content-that',
        'a2-subject-questions', 'a2-passive-present-how', 'a2-passive-past-focus',
        'a2-relative-clauses-scope', 'a2-conditional-everyday', 'a2-conditional-pattern-or-prediction',
        'a2-linking-ideas-practice', 'a2-clauses-before-after-time', 'a2-clause-that-basic-reports',
        // 実践・応用
        'a2-choose-when-or-if', 'a2-spoken-so-and-not-replies', 'a2-parse-subject-and-verb',
        'a2-parse-notices-and-messages',
        // 文型・文構造
        'a2-syntax-phrase-and-clause',
      ],
    },
  ],
  B1: [
    {
      id: 'perfect',
      title: '現在完了形・現在完了進行形・過去完了形',
      topicIds: [
        'b1-perfect-or-past', 'b1-unfinished-period', 'b1-since-clauses',
        'b1-perfect-occasion', 'b1-present-perfect-response', 'b1-perfect-continuous',
        'b1-perfect-process', 'b1-past-perfect', 'b1-past-perfect-details',
        'b1-past-deadline', 'b1-perfect-short-answers', 'b1-time-distance',
        'b1-prior-deadline-then-now',
        'b1-perfect-in-context', 'b1-past-anchors-in-context',
        // 実践・応用
        'b1-choose-waiting-or-been-waiting', 'b1-compose-past-and-now', 'b1-error-time-and-duration',
        'b1-spoken-dropped-auxiliaries',
      ],
    },
    {
      id: 'tenses',
      title: '時制・未来表現の使い分け',
      topicIds: [
        'b1-state-or-action', 'b1-narrative-tenses', 'b1-past-story-sequence',
        'b1-past-habits', 'b1-get-used-to', 'b1-future-time-clauses',
        'b1-future-choices', 'b1-time-clause-order', 'b1-imminent-and-scheduled',
        'b1-future-possibility', 'b1-scheduled-vs-expected', 'b1-prior-temporary-habit',
        'b1-tenses-in-conversation', 'b1-plans-and-timing-in-context',
        // 実践・応用
        'b1-choose-was-going-to', 'b1-compose-work-and-study', 'b1-parse-story-order',
      ],
    },
    {
      id: 'voice',
      title: '受動態・使役表現',
      topicIds: [
        'b1-passive-aspect', 'b1-passive-agent', 'b1-passive-two-objects',
        'b1-make-let-help', 'b1-causative-request', 'b1-passive-questions',
        'b1-passive-and-states', 'b1-passive-instructions', 'b1-passive-report-recipient',
        'b1-causative-permission-forms',
        'b1-passive-in-context', 'b1-causative-in-context',
        // 実践・応用
        'b1-compose-travel-problems', 'b1-error-passive-and-subjects',
        // 文型・文構造
        'b1-syntax-passive-patterns',
      ],
    },
    {
      id: 'relatives',
      title: '関係代名詞・関係副詞・分詞による修飾',
      topicIds: [
        'b1-relative-object', 'b1-relative-where', 'b1-relative-place-time',
        'b1-nondefining-relative', 'b1-relative-combining', 'b1-whose-basic',
        'b1-relative-ending-preposition', 'b1-participial-adjectives', 'b1-participial-modifiers',
        'b1-participial-choices', 'b1-relative-adverb-alternatives', 'b1-noun-with-side-information',
        'b1-relative-in-context', 'b1-modifiers-in-context',
        // 実践・応用
        'b1-choose-articles-general-or-specific', 'b1-choose-countable-meaning', 'b1-compose-descriptions',
        'b1-error-meaning-check', 'b1-spoken-fronting-and-fragments', 'b1-parse-long-subjects',
        'b1-parse-modifier-targets',
        // 文型・文構造
        'b1-syntax-adjective-clauses', 'b1-syntax-prepositional-phrases', 'b1-syntax-find-the-skeleton',
      ],
    },
    {
      id: 'verb-patterns',
      title: '不定詞・動名詞・動詞の語法',
      topicIds: [
        'b1-verb-pattern-meaning', 'b1-verb-forms-of-perception', 'b1-remember-and-forget',
        'b1-ing-after-prepositions', 'b1-verb-object-to', 'b1-verb-actions-not-done',
        'b1-infinitive-not-to', 'b1-infinitive-after-nouns', 'b1-need-means',
        'b1-seem-and-appear', 'b1-verb-infinitive-decisions', 'b1-evaluation-with-it',
        'b1-verb-patterns-in-context', 'b1-nonfinite-in-context',
        // 実践・応用
        'b1-nuance-softening-opinions',
        // 文型・文構造
        'b1-syntax-beyond-five-patterns', 'b1-syntax-one-verb-many-patterns', 'b1-syntax-verb-pairs', 'b1-syntax-required-or-optional', 'b1-syntax-infinitive-roles', 'b1-syntax-ing-ed-roles', 'b1-syntax-causative-perception',
      ],
    },
    {
      id: 'reported-speech',
      title: '間接疑問文・間接話法・付加疑問文',
      topicIds: [
        'b1-embedded-questions', 'b1-embedded-choice', 'b1-reported-statements',
        'b1-reported-requests', 'b1-reported-viewpoint', 'b1-whether-to',
        'b1-question-tags', 'b1-answer-tags', 'b1-asking-without-question-mark',
        'b1-report-request-or-statement', 'b1-softening-questions', 'b1-reporting-modals',
        'b1-reporting-in-context', 'b1-questions-in-context',
        // 実践・応用
        'b1-choose-say-tell-ask', 'b1-compose-reporting-messages', 'b1-error-reporting-and-questions',
        'b1-spoken-reply-questions', 'b1-spoken-right-and-statement-questions', 'b1-parse-who-said-what',
        'b1-nuance-polite-requests',
        // 文型・文構造
        'b1-syntax-noun-clauses',
      ],
    },
    {
      id: 'conditions',
      title: '条件文・仮定法・助動詞による推量',
      topicIds: [
        'b1-past-ability', 'b1-ability-in-situations', 'b1-ability-across-time',
        'b1-present-deduction', 'b1-modal-guess-evidence', 'b1-obligation-contrast',
        'b1-advice-and-warning', 'b1-second-conditional', 'b1-condition-forms',
        'b1-wish-present', 'b1-wish-current-ability', 'b1-negative-condition-result',
        'b1-not-allowed-or-uncertain',
        'b1-modals-in-context', 'b1-conditions-in-context',
        // 実践・応用
        'b1-choose-possibility-can-could-may-might', 'b1-compose-conditions-and-plans', 'b1-parse-instructions-and-conditions',
        'b1-nuance-advice-strength', 'b1-nuance-certainty-scale',
      ],
    },
    {
      id: 'links',
      title: '句動詞・従属節・接続表現・その他の応用',
      topicIds: [
        'b1-reflexives', 'b1-phrasal-objects', 'b1-phrasal-object-types',
        'b1-contrasting-connectors', 'b1-result-connectors', 'b1-linking-contrast',
        'b1-purposes', 'b1-paired-choices', 'b1-since-reason-or-time',
        'b1-punctuating-links', 'b1-degree-comparatives', 'b1-comparison-noun-amount',
        'b1-become-comparison', 'b1-adverb-fine-differences', 'b1-so-such',
        'b1-degree-and-result', 'b1-short-agreement', 'b1-also-too-either',
        'b1-degree-adverb-position', 'b1-verbs-and-prepositions',
        'b1-phrasal-in-context', 'b1-connectors-in-context',
        // 実践・応用
        'b1-choose-some-any-no', 'b1-choose-as-or-like', 'b1-compose-reasons-and-opinions',
        'b1-error-verbs-and-prepositions', 'b1-spoken-rephrasing',
        // 文型・文構造
        'b1-syntax-adverb-clauses',
      ],
    },
  ],
  B2: [
    {
      id: 'advanced-time',
      title: '時制・完了形・進行形の高度な使い分け',
      topicIds: [
        'b2-future-continuous', 'b2-future-perfect', 'b2-past-perfect-continuous',
        'b2-future-perfect-continuous', 'b2-future-from-past', 'b2-past-perfect-process',
        'b2-perfect-states', 'b2-by-until', 'b2-completion-in-time-clauses',
        'b2-immediate-future', 'b2-retrospective-future', 'b2-perfect-from-a-viewpoint',
        'b2-progressive-perspective', 'b2-perfect-repetition-and-duration', 'b2-temporal-shifts-in-a-story',
        'b2-future-three-checkpoints', 'b2-future-progress-appointments', 'b2-future-deadline-and-duration',
        'b2-future-time-or-question', 'b2-retelling-an-expected-plan', 'b2-past-progress-evidence',
        'b2-past-before-and-after-narration', 'b2-progressive-repeated-reaction', 'b2-news-time-scope',
        'b2-time-in-short-reports',
        // 実践・応用
        'b2-choose-be-or-being', 'b2-compose-work-progress', 'b2-compose-plans-with-uncertainty',
      ],
    },
    {
      id: 'conditionals',
      title: '仮定法過去完了・混合仮定法',
      topicIds: [
        'b2-third-conditional', 'b2-mixed-conditionals', 'b2-wishes-past',
        'b2-preferences', 'b2-third-modal-results', 'b2-third-conditional-negatives',
        'b2-mixed-present-to-past', 'b2-mixed-past-to-present', 'b2-unreal-conditions-without-if',
        'b2-implied-condition-results', 'b2-remoteness-and-conditions', 'b2-conditional-inversion',
        'b2-past-wish-or-result', 'b2-only-if-and-if', 'b2-preferences-in-hindsight',
        'b2-counterfactual-past-facts', 'b2-past-condition-next-day', 'b2-current-trait-with-previous-choice',
        'b2-indirect-condition-to-explicit', 'b2-supposing-scenario-planning', 'b2-it-is-time',
        'b2-wish-or-hope-in-context', 'b2-preference-versus-frustration', 'b2-conditions-on-paper-and-in-talk',
        // 実践・応用
        'b2-compose-hindsight',
      ],
    },
    {
      id: 'modal-perfect',
      title: '助動詞と完了形・推量・後悔・義務',
      topicIds: [
        'b2-modal-perfect-deduction', 'b2-modal-perfect-advice', 'b2-past-necessity',
        'b2-might-have-negative', 'b2-past-deduction-progress', 'b2-could-have-ability',
        'b2-should-have-expectation', 'b2-should-not-have', 'b2-obligation-and-certainty-past',
        'b2-will-have-inference', 'b2-modal-perfect-missing-evidence', 'b2-needed-action-and-expectation',
        'b2-modal-perfect-reproach',
        'b2-modal-evidence-conflicting-signs', 'b2-deduction-with-no-event', 'b2-expected-completion-delayed',
        'b2-unnecessary-work-vs-prevented-work', 'b2-negative-advice-versus-action', 'b2-modal-perfect-passive-evidence',
        'b2-progressive-deductions-with-duration', 'b2-ability-not-taken-or-past-success', 'b2-duties-up-to-now-or-back-then',
        'b2-scaled-past-possibilities', 'b2-modal-perfect-negation-focus',
        // 実践・応用
        'b2-choose-modal-perfect-by-evidence', 'b2-choose-should-could-would-have', 'b2-choose-present-certainty',
        'b2-compose-expectations-and-evidence', 'b2-error-modals-and-hypotheticals', 'b2-nuance-criticism-and-regret',
      ],
    },
    {
      id: 'nonfinite',
      title: '分詞構文・不定詞・動名詞の応用',
      topicIds: [
        'b2-participle-clauses', 'b2-perfect-participle', 'b2-passive-infinitive',
        'b2-perfect-infinitive-inference', 'b2-passive-gerund', 'b2-perfect-gerund',
        'b2-regret-and-go-on', 'b2-ing-subjects', 'b2-infinitive-result',
        'b2-participle-reasons-results', 'b2-participle-short-clauses', 'b2-perfect-passive-participle',
        'b2-infinitive-time-and-continuity', 'b2-perfect-infinitive-negation', 'b2-infinitive-choice-on-taking-action',
        'b2-gerund-who-did-what', 'b2-gerund-time-in-apology', 'b2-to-infinitive-unexpected-return',
        'b2-participle-time-retain-connectors', 'b2-participle-which-actor-matters', 'b2-participle-cause-effect-writing',
        // 実践・応用
        'b2-parse-reduced-clauses',
        // 文型・文構造
        'b2-syntax-participle-clause-structure',
      ],
    },
    {
      id: 'noun-clauses',
      title: '複雑な関係詞・名詞句・名詞節',
      topicIds: [
        'b2-relative-prepositions', 'b2-relative-extended', 'b2-noun-phrases',
        'b2-noun-clauses', 'b2-content-versus-relative', 'b2-fused-what',
        'b2-free-choice-relative', 'b2-whether-options', 'b2-number-and-agreement',
        'b2-inanimate-whose', 'b2-relative-reference', 'b2-noun-modifier-attachment',
        'b2-relative-precision', 'b2-relative-share-and-exceptions', 'b2-relative-time-and-reason-formal',
        'b2-apposition-for-readers', 'b2-noun-reference-across-sentences', 'b2-content-holder-and-fact',
        'b2-what-versus-which-choice', 'b2-attachment-proofreading', 'b2-noun-agreement-after-quantifiers',
        // 実践・応用
        'b2-choose-articles-in-reports', 'b2-compose-describing-people', 'b2-parse-news-main-verb',
        'b2-parse-insertions-and-apposition', 'b2-parse-noun-clause-subjects', 'b2-parse-technical-attachment',
        // 文型・文構造
        'b2-syntax-nested-clauses', 'b2-syntax-structural-ambiguity',
      ],
    },
    {
      id: 'reporting',
      title: '受動態・使役・報告表現の応用',
      topicIds: [
        'b2-passive-reporting', 'b2-causative', 'b2-reporting-verbs',
        'b2-modal-passive', 'b2-passive-perfect-other-times', 'b2-particle-passive',
        'b2-arranging-and-doing', 'b2-reporting-evidence', 'b2-report-motives',
        'b2-insist-assertion-or-demand', 'b2-report-remind-and-persuade',
        'b2-reported-belief-time', 'b2-attribution-with-uncertainty', 'b2-causative-keep-the-actor',
        'b2-unplanned-get-passive', 'b2-report-accusation-and-credit', 'b2-report-recommendation-patterns',
        'b2-particle-roles-in-reports', 'b2-passive-information-flow', 'b2-report-without-changing-force',
        'b2-multi-source-report',
        // 実践・応用
        'b2-compose-processes', 'b2-compose-reporting-others', 'b2-error-passive-and-reporting',
        'b2-error-causatives-and-patterns', 'b2-nuance-passive-responsibility',
        // 文型・文構造
        'b2-syntax-verb-complement-patterns',
      ],
    },
    {
      id: 'emphasis',
      title: '強調・倒置・省略・代用表現',
      topicIds: [
        'b2-ellipsis', 'b2-emphasis-auxiliaries', 'b2-cleft',
        'b2-negative-inversion', 'b2-substitution', 'b2-ellipsis-in-dialogue',
        'b2-ellipsis-linked-sentences', 'b2-so-do-i-so-i-do', 'b2-focus-adverbs',
        'b2-cleft-focus-contrast', 'b2-inversion-only-and-until', 'b2-inversion-closely-following',
        'b2-ellipsis-fit-the-auxiliary', 'b2-one-and-some-substitutes', 'b2-so-not-and-speaker-attitude',
        'b2-substitute-to-compare-like-with-like', 'b2-focus-scope-in-speech', 'b2-cleft-correct-the-misunderstanding',
        'b2-parallel-structure-in-briefings',
        // 実践・応用
        'b2-error-or-unnatural', 'b2-spoken-modal-replies', 'b2-spoken-tags-advanced',
        'b2-spoken-discourse-markers', 'b2-parse-parallel-structures',
        // 文型・文構造
        'b2-syntax-dummy-it', 'b2-syntax-existential-there', 'b2-syntax-ellipsis-insertion', 'b2-syntax-cleft-or-dummy', 'b2-syntax-inversion-structure',
      ],
    },
    {
      id: 'discourse',
      title: '複雑な従属節・接続表現・文体・ニュアンス',
      topicIds: [
        'b2-conditional-connectors', 'b2-subordinate-nuance', 'b2-formal-register',
        'b2-hedging', 'b2-comparative-changes', 'b2-adjective-degree',
        'b2-as-if', 'b2-reason-context', 'b2-even-so-and-nevertheless',
        'b2-while-and-whereas', 'b2-regardless-of-outcome', 'b2-result-or-purpose-links',
        'b2-softening-in-requests', 'b2-not-necessarily', 'b2-whatever-the-condition',
        'b2-recommendation-with-evidence',
        'b2-fact-or-hypothetical-concession', 'b2-concession-noun-or-clause', 'b2-result-link-in-a-report',
        'b2-purpose-with-different-actors', 'b2-conditional-policy-language', 'b2-contrast-versus-correction',
        'b2-edit-the-link-between-ideas', 'b2-amounts-in-a-fair-comparison', 'b2-adverb-scope-in-numbers',
        'b2-what-a-report-can-claim', 'b2-disagree-and-offer-an-option', 'b2-reference-in-a-short-paragraph',
        'b2-negation-with-quantities',
        // 実践・応用
        'b2-choose-quantifiers-in-reports', 'b2-choose-unless-or-if-not', 'b2-choose-as-if-real-or-unreal',
        'b2-compose-opinions-and-concessions', 'b2-compose-polite-emails', 'b2-spoken-casual-to-written',
        'b2-spoken-speech-vs-writing', 'b2-parse-negation-scope', 'b2-parse-paragraph-logic',
        'b2-parse-business-sentences', 'b2-nuance-suggestions-in-meetings', 'b2-nuance-email-register',
        'b2-nuance-tentative-opinions',
        // 文型・文構造
        'b2-syntax-secondary-complements', 'b2-syntax-long-sentences',
      ],
    },
  ],
}

export function grammarUnitsFor(level: GrammarLevel): GrammarUnit[] {
  const topics = grammarTopics.filter((topic) => topic.level === level)
  const assigned = new Set(definitions[level].flatMap(({ topicIds }) => topicIds))
  const units = definitions[level].map(({ id, title, topicIds }) => ({
    id, title, topics: topics.filter((topic) => topicIds.includes(topic.id)),
  }))
  const other = topics.filter(({ id }) => !assigned.has(id))
  if (other.length) units.push({ id: 'other', title: 'その他の文法', topics: other })
  return units.filter((unit) => unit.topics.length > 0)
}
