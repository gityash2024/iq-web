// Section copy is kept with the article it describes. Existing titles, dates and bylines live in site.ts.
export const notes: Record<string, string[][]> = {
  'insight-explainable-ai': [
    [
      'Beyond the buzzword',
      'Explainability is useful when it changes the quality of a decision. In medical imaging, that means connecting model output to the evidence a clinician can inspect, question and carry into a signed report.',
    ],
    [
      'Three signals to inspect',
      'A saliency map highlights regions associated with a prediction. Attention weights describe how a model distributes focus. A summary puts the finding into familiar clinical language. Each answers a different question. A bright region alone cannot establish whether a finding is correct.',
    ],
    [
      'The operating pattern',
      'Start with the original series. Find the slice cited in the draft, switch off the overlay and compare the two views. A reviewer should be able to disagree without losing access to the source.',
    ],
    [
      'What to ask next',
      'Ask where the evidence lives, what happens when a clinician disagrees and how the deployment team sees drift. Follow one corrected finding into the signed report to check the answers.',
    ],
  ],
  'insight-trust-feature': [
    [
      'A test of reliability',
      'A study arrives without a required sequence. What should the reader see? A blank result could mean that nothing was found, that processing failed or that the model never ran. Those are very different states.',
    ],
    [
      'Make the status visible',
      'Keep the original study available and show which series the model received. If a sequence is missing, identify it directly. A reader can then decide how to proceed without waiting for an engineer to inspect a log.',
    ],
    [
      'Keep corrections attached',
      'A radiologist may change the wording while keeping a measurement, or reject the entire suggestion. Record those actions separately. A count of edits alone cannot tell a team which part of the product needs attention.',
    ],
    [
      'Review a failure together',
      'During evaluation, ask a clinician and an engineer to reconstruct the same interrupted study. Compare the worklist, the final report and the audit history. Disagreement between those views points to a specific design problem.',
    ],
  ],
  'insight-human-oversight': [
    [
      'Start with the source',
      'A clinician needs a fast way back to the image. Put the series and slice beside the finding. Opening the reference should preserve orientation and allow the reader to hide an overlay.',
    ],
    [
      'Offer distinct decisions',
      'Accept, modify and dismiss represent different judgments. An edit should retain a link to the earlier wording. A dismissal should remove the suggestion from the draft while leaving a record for review.',
    ],
    [
      'Handle interruptions',
      'A reading session may pause for a phone call or a handoff. Save the draft separately from the signature and identify which findings still need a decision. A returning reader should be able to resume at that point.',
    ],
    [
      'Close the loop',
      'Show the final text before sign-off and attribute the decision to the reviewer. Afterward, compare a sample of corrections with the original suggestions. Frequent wording edits and missed regions call for different follow-up.',
    ],
  ],
  'insight-drift-monitoring': [
    [
      'What changed in the input?',
      'A new reconstruction kernel or a scanner software update can shift the images a model receives. Start with study counts, sequence availability and acquisition metadata by site. An aggregate across the entire network can hide a change at one facility.',
    ],
    [
      'Review at different intervals',
      'Check incoming studies for missing series at ingestion. Compare score distributions and flag rates over a rolling window. When reviewed labels become available, revisit the same cohort to see whether clinical performance changed.',
    ],
    [
      'Interpret an alert',
      'An increase in flagged studies could reflect a different patient mix. Compare similar protocols, check sample sizes and record any recent rollout. A shift in the scores is a reason to investigate. It does not establish a decline in accuracy.',
    ],
    [
      'Make the response traceable',
      'Assign an owner to the investigation. Record the affected sites, time window and model version, then document the decision to continue monitoring, limit use or roll back.',
    ],
  ],
  'insight-dicom-sr': [
    [
      'Begin with the receiving system',
      'A structured report can pass validation and still be difficult to read in the target archive. Start with the PACS viewer that clinicians actually open. Check how it displays measurements, source references and later corrections.',
    ],
    [
      'Keep measurements meaningful',
      'A number needs a concept, a unit and an anatomical context. For a length measurement, record the coded meaning and unit alongside the numeric value. Keep the reference to the original image and frame with the measurement.',
    ],
    [
      'Follow a finding back',
      'Open the stored report and select a finding. Does the viewer navigate to the right series and frame? Test a study with multiple reconstructions, where a series description alone may be ambiguous.',
    ],
    [
      'Test the return trip',
      'Export a test report, retrieve it from the archive and compare the structured fields. Repeat after a correction. The latest report should remain identifiable without losing the earlier version.',
    ],
  ],
  'insight-saliency-attention': [
    [
      'Two different questions',
      'A saliency method estimates how a prediction relates to regions of the input. Attention describes how a particular layer weights information. The two maps can look similar even though their values have different meanings.',
    ],
    [
      'Read saliency with care',
      'An overlay may light up a strong edge, a marker or a border. Switch back to the original image and examine what lies underneath. Check adjacent slices before treating a single bright patch as meaningful.',
    ],
    [
      'Look beyond a single head',
      'Attention can vary across layers and heads. Averaging them makes a compact visualization but can conceal conflicting patterns. Ask which layers contributed and how the display was normalized.',
    ],
    [
      'Choose a comparison',
      'For a localization question, compare the overlay with independently reviewed regions. For a model investigation, compare attention patterns across similar inputs. Neither view can replace clinical review of the source study.',
    ],
  ],
};
