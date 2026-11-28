//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

const DetailsPanel = ({sourceLang, LangModel}) => {
		const stats = LangModel.getStats(sourceLang);
		return (
				<table className="table table-striped table-hover">
						<thead>
								<tr>
										<th>Based on</th>
										<th>Chars / word</th>
								</tr>
						</thead>
						<tbody>
								{stats.map(renderRow)}
						</tbody>
				</table>
		)
}

const renderRow = (data, i) => {
		const source = data.source;
		const charsPerWord = data.charsPerWord;
		return (
				<tr key={i}>
						<td>{source}</td>
						<td>{charsPerWord}</td>
				</tr>
		);
}

export default DetailsPanel;
