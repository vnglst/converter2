//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//
import { Component, createRef } from 'react';
import './App.scss';

import LinesToWords from './Converter/LinesToWords/LinesToWords.jsx';
import WordsToLines from './Converter/WordsToLines/WordsToLines.jsx';
import Settings from './Converter/Settings/Settings.jsx';

import store from './utils/LocalStorage.js';

const settingsGlyphicon = <span className="glyphicon glyphicon-cog" aria-hidden="true" />;

export default class App extends Component {
		constructor(props) {
				super(props);
				const defaultState = {
						charsPerLine: '55',
						charsPerPage: '1500',
						wordsPerDay: '2000',
						hoursPerDay: '7'
				};
				this.storeName = 'AppState-v-16-02-2016';
				const storedState = store(this.storeName);
				this.state = {
						...(storedState || defaultState),
						activeKey: 1
				};
				this.tabKeys = [1, 2, 3];
				this.tabRefs = {
						1: createRef(),
						2: createRef(),
						3: createRef()
				};
		};
		componentDidUpdate (prevProps, prevState) {
			// Persist settings only when they change; tab switches must not write.
			const {charsPerLine, charsPerPage, wordsPerDay, hoursPerDay} = this.state;
			if (
				charsPerLine !== prevState.charsPerLine ||
				charsPerPage !== prevState.charsPerPage ||
				wordsPerDay !== prevState.wordsPerDay ||
				hoursPerDay !== prevState.hoursPerDay
			) {
				store(this.storeName, {charsPerLine, charsPerPage, wordsPerDay, hoursPerDay});
			}
		}
		_selectTab = (activeKey) => (event) => {
				event.preventDefault();
				this.setState({activeKey});
		};
		_focusTab = (activeKey) => {
				const tab = this.tabRefs[activeKey].current;
				if (tab) tab.focus();
		};
		_handleTabKeyDown = (event) => {
				const keys = this.tabKeys;
				const index = keys.indexOf(this.state.activeKey);
				let nextKey = null;
				switch (event.key) {
						case 'ArrowRight':
						case 'ArrowDown':
								nextKey = keys[(index + 1) % keys.length];
								break;
						case 'ArrowLeft':
						case 'ArrowUp':
								nextKey = keys[(index - 1 + keys.length) % keys.length];
								break;
						case 'Home':
								nextKey = keys[0];
								break;
						case 'End':
								nextKey = keys[keys.length - 1];
								break;
						default:
								return;
				}
				event.preventDefault();
				this.setState({activeKey: nextKey}, () => this._focusTab(nextKey));
		};
		render() {
				const { activeKey } = this.state;
				return (
						<div>
								<ul className="nav nav-tabs" role="tablist">
										<li role="presentation" className={activeKey === 1 ? 'active' : ''}>
												<a
													ref={this.tabRefs[1]}
													href="#line-to-word"
													role="tab"
													id="line-to-word-tab"
													aria-controls="line-to-word"
													aria-selected={activeKey === 1}
													tabIndex={activeKey === 1 ? 0 : -1}
													onClick={this._selectTab(1)}
													onKeyDown={this._handleTabKeyDown}>
														Line → Word
												</a>
										</li>
										<li role="presentation" className={activeKey === 2 ? 'active' : ''}>
												<a
													ref={this.tabRefs[2]}
													href="#word-to-line"
													role="tab"
													id="word-to-line-tab"
													aria-controls="word-to-line"
													aria-selected={activeKey === 2}
													tabIndex={activeKey === 2 ? 0 : -1}
													onClick={this._selectTab(2)}
													onKeyDown={this._handleTabKeyDown}>
														Word → Line
												</a>
										</li>
										<li role="presentation" className={activeKey === 3 ? 'active' : ''}>
												<a
													ref={this.tabRefs[3]}
													href="#settings"
													role="tab"
													id="settings-tab"
													aria-controls="settings"
													aria-selected={activeKey === 3}
													tabIndex={activeKey === 3 ? 0 : -1}
													onClick={this._selectTab(3)}
													onKeyDown={this._handleTabKeyDown}>
														{settingsGlyphicon}
												</a>
										</li>
								</ul>
								<div className="tab-content">
										<div role="tabpanel" aria-labelledby="line-to-word-tab" className={activeKey === 1 ? 'tab-pane active' : 'tab-pane'} id="line-to-word">
												<LinesToWords {...this.state}/>
										</div>
										<div role="tabpanel" aria-labelledby="word-to-line-tab" className={activeKey === 2 ? 'tab-pane active' : 'tab-pane'} id="word-to-line">
												<WordsToLines {...this.state}/>
										</div>
										<div role="tabpanel" aria-labelledby="settings-tab" className={activeKey === 3 ? 'tab-pane active' : 'tab-pane'} id="settings">
												<Settings {...this.state}
													_changeCharsPerLine={(charsPerLine) => this.setState({charsPerLine})}
													_changeCharsPerPage={(charsPerPage) => this.setState({charsPerPage})}
													_changeWordsPerDay={(wordsPerDay) => this.setState({wordsPerDay})}
													_changeHoursPerDay={(hoursPerDay) => this.setState({hoursPerDay})}
													/>
										</div>
								</div>
						</div>
				);
		}
}
