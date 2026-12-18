import { ChangeEvent } from 'react';

interface Props {
  minWatchedPercentage: number;
  disabled: boolean;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const MinWatchedPercentage = ({
  minWatchedPercentage,
  disabled,
  handleChange,
}: Props) => {
  return (
    <section>
      <h4 className="youtube-magic-popup__select-heading">
        Hide watched videos from:
      </h4>
      <label className="youtube-magic-popup__range">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={minWatchedPercentage}
          disabled={disabled}
          onChange={handleChange}
        />
        <span className="youtube-magic-popup__range-value">
          {minWatchedPercentage}%
        </span>
      </label>
    </section>
  );
};
