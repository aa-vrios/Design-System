import { ComponentMeta, ComponentStory } from '@storybook/react';
import React, { useState } from 'react';
import SelectPeople, { PeopleOptions } from './index';

export default {
  title: 'SelectPeople',
  component: SelectPeople,
} as ComponentMeta<typeof SelectPeople>;

const defaultPropsPersons = {
  [PeopleOptions.ADULTS]: 1,
  [PeopleOptions.CHILDREN]: 0,
  [PeopleOptions.BABIES]: 0,
  [PeopleOptions.MASCOTAS]: false,
  [PeopleOptions.TOTAL]: 0,
};

const Template: ComponentStory<typeof SelectPeople> = ({
  persons,
  ...args
}) => {
  const [valuePersons, setValueValuePersons] = useState(persons);

  const handleChange = (key, value) => {
    const total = Object.keys(valuePersons).reduce((acc, innerKey) => {
      if (
        innerKey == key ||
        PeopleOptions.BABIES == innerKey ||
        PeopleOptions.TOTAL == innerKey
      )
        return acc;
      return acc + valuePersons[innerKey];
    }, 0);
    setValueValuePersons({
      ...valuePersons,
      [key]: value,
      [PeopleOptions.TOTAL]: total + value,
    });
  };

  return (
    <SelectPeople {...args} changeProps={handleChange} persons={valuePersons} />
  );
};

export const VariantStandard = Template.bind({});
VariantStandard.args = {
  typologyMaxCapacity: 6,
  handleClose: console.log,
  aceptaMascotas: true,
  persons: defaultPropsPersons,
};

export const VariantManyPeople = Template.bind({});
VariantManyPeople.args = {
  typologyMaxCapacity: 20,
  handleClose: console.log,
  aceptaMascotas: true,
  persons: {
    ...defaultPropsPersons,
    [PeopleOptions.ADULTS]: 15,
    [PeopleOptions.TOTAL]: 15,
  },
};
export const VariantNoMaxCapacity = Template.bind({});
VariantNoMaxCapacity.args = {
  typologyMaxCapacity: 0,
  handleClose: console.log,
  aceptaMascotas: true,
  persons: defaultPropsPersons,
};
