<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "ganador".
 *
 * @property int $actor_id
 * @property int $premio_id
 *
 * @property Actor $actor
 * @property Premio $premio
 */
class Ganador extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'ganador';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['actor_id', 'premio_id'], 'required'],
            [['actor_id', 'premio_id'], 'integer'],
            [['actor_id', 'premio_id'], 'unique', 'targetAttribute' => ['actor_id', 'premio_id']],
            [['actor_id'], 'exist', 'skipOnError' => true, 'targetClass' => Actor::class, 'targetAttribute' => ['actor_id' => 'actor_id']],
            [['premio_id'], 'exist', 'skipOnError' => true, 'targetClass' => Premio::class, 'targetAttribute' => ['premio_id' => 'premio_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'actor_id' => 'Actor ID',
            'premio_id' => 'Premio ID',
        ];
    }

    /**
     * Gets query for [[Actor]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getActor()
    {
        return $this->hasOne(Actor::class, ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[Premio]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPremio()
    {
        return $this->hasOne(Premio::class, ['premio_id' => 'premio_id']);
    }
}
