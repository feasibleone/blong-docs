import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{n as t,t as n}from"./DiagramViewer-XIfR4pCM.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r={title:`Viewers/DiagramViewer`,component:n,parameters:{layout:`padded`,docs:{description:{component:`DiagramViewer stories — the renderer registry, and what happens when it has
nothing to offer.

The diagram text below is the shape the semantic-log service emits: a Mermaid
sequence diagram whose participant names are namespaces and whose arrows are
the calls between them (a leg id, then the participant it was aimed at). The
second and third stories are the two failures a real deployment meets — a
notation this build has no renderer for, and text that is not a diagram at
all — and both are shown rather than blank.`}}},tags:[`autodocs`]},i=`%% access.user.find observed 4 times, last 2026-09-17T12:40:31.000Z
sequenceDiagram
    participant access
    participant db
    participant party
    access->>db: access.db.party.subject.find
    db->>party: db.party.subject.find
    party-->>db: found
    db-->>access: ok`,a={args:{diagram:i}},o={args:{diagram:i,renderer:`react-flow`}},s={args:{diagram:`this is not a diagram`}},c={args:{diagram:``}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    diagram: OBSERVED_FLOW
  }
}`,...a.parameters?.docs?.source},description:{story:`What the service produces for an observed flow, drawn by the default renderer.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    diagram: OBSERVED_FLOW,
    renderer: 'react-flow'
  }
}`,...o.parameters?.docs?.source},description:{story:`A notation no renderer is registered for: the text is shown as it came.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    diagram: 'this is not a diagram'
  }
}`,...s.parameters?.docs?.source},description:{story:`Text that is not a diagram: nothing is drawn, and nothing is hidden either.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    diagram: ''
  }
}`,...c.parameters?.docs?.source},description:{story:`Nothing observed yet is an empty diagram, not an error.`,...c.parameters?.docs?.description}}},l=[`ObservedFlow`,`UnknownNotation`,`NotADiagram`,`Empty`]})))()}u();export{c as Empty,s as NotADiagram,a as ObservedFlow,o as UnknownNotation,l as __namedExportsOrder,r as default};