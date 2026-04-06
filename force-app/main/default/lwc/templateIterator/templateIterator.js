import { LightningElement } from 'lwc';

export default class TemplateIterator extends LightningElement {
     concepts = [
        {
            id: 1,
            topic: 'Reactivity',
            concept: '@track',
            isRich: false
        },
        {
            id: 2,
            topic: 'Parent-Child communication',
            concept: '@api',
            isRich: false
        },
        {
            id: 3,
            topic: 'Child-Parent Communication',
            concept: 'custom dispatchEvent',
            isRich: false
        },
        {
            id: 4,
            topic: 'Lifecycle Hooks',
            concept: 'Constructor<br/>connectedCallback<br/>renderedCallback render<br/>disconnectedCallback<br/>errorCallback',
            isRich: true
        },
        {
            id: 5,
            topic: 'Lightning Data Service(LDS)',
            concept: '@wire',
            isRich: false
        }
    ];
}