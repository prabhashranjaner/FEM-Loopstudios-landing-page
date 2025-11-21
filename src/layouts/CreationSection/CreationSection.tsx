import Button from "../../components/Button/Button";
import Card from "../../components/Card/Card";
import { Heading2 } from "../../styles/shared";
import dataArr from "../../../data.json";
import {
  ButtonWrapperStyle,
  GridStyle,
  SectionElStyle,
  SectionFooterStyle,
  SectionHeaderStyle,
} from "./CreationSection.style";

const CreationSection = () => {
  return (
    <SectionElStyle>
      <SectionHeaderStyle>
        <Heading2>Our creations</Heading2>
        <ButtonWrapperStyle>
          <Button />
        </ButtonWrapperStyle>
      </SectionHeaderStyle>
      <GridStyle>
        {dataArr.map((data: DataType) => (
          <Card key="data.image" data={data} />
        ))}
      </GridStyle>

      <SectionFooterStyle>
        <Button />
      </SectionFooterStyle>
    </SectionElStyle>
  );
};

export default CreationSection;

export type DataType = {
  image: string;
  title: string;
};
