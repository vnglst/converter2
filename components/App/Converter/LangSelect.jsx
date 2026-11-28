import { useId } from 'react';

export default function LangSelect({ languageData, langLabel, currentLang, onLangChange }) {
	const id = `langSelect-${useId().replace(/:/g, '')}`;
	return (
		<div className="form-group">
			<label className="col-sm-3 control-label" htmlFor={id}>
				{langLabel}
			</label>
			<div className="col-sm-9">
				<select
					value={currentLang}
					onChange={event => onLangChange(event.target.value)}
					className="form-control"
					id={id}>
					{languageData.map((language, i) => (
						<option key={i} value={language.name}>
							{language.name}
						</option>
					))}
				</select>
			</div>
		</div>
	)
}
